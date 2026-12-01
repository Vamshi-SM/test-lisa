// GET  /api/console/firms: every firm instance, plus server headroom.
// POST /api/console/firms: onboard a firm: record it, then provision in the background.
import { z } from 'zod';
import { adminPb, handle, HttpError } from '@/lib/os/server';
import { checkSub, jobJson, nsEvent, runJob, takenSubs, withServer, type ServerStatus } from '@/lib/os/console';
import { LicenseSchema } from '@/lib/os/license';
import { provisionFirm } from '@/lib/os/console-flow';
import { requireConsoleAdmin } from '../_auth';

const Body = z.object({
  name: z.string().trim().min(2).max(200),
  sub: z.string().trim().toLowerCase(),
  admin: z.object({ name: z.string().trim().min(1).max(300), email: z.string().trim().toLowerCase().email().max(300) }),
  license: LicenseSchema,
});

export const GET = handle(async (req: Request) => {
  await requireConsoleAdmin(req);
  const pb = await adminPb();
  const firms = await pb.collection('ns_firms').getFullList<any>({ sort: 'name', filter: 'status != "destroyed"' });
  let server: ServerStatus | null = null;
  try { server = jobJson(await runJob('status', ['--json'], 60_000)); } catch { /* provisioner busy or down */ }
  return Response.json({ firms: withServer(firms.map(({ console_key, ...f }) => f), server), server });
});

export const POST = handle(async (req: Request) => {
  const { user } = await requireConsoleAdmin(req);
  const parsed = Body.safeParse(await req.json().catch(() => ({})));
  if (!parsed.success) throw new HttpError(400, parsed.error.issues[0]?.message || 'Check the form');
  const b = parsed.data;
  const pb = await adminPb();
  let server: ServerStatus | null = null;
  try { server = jobJson(await runJob('status', ['--json'], 60_000)); } catch { throw new HttpError(503, 'The provisioner is busy; try again in a minute'); }
  const taken = takenSubs(await pb.collection('ns_firms').getFullList<any>({ fields: 'sub', filter: 'status != "destroyed"' }), server);
  const why = checkSub(b.sub, taken);
  if (why) throw new HttpError(400, why);
  const rec = await pb.collection('ns_firms').create({ sub: b.sub, name: b.name, server: 'india-1', status: 'provisioning', auto_upgrade: false, license: b.license, admin_name: b.admin.name, admin_email: b.admin.email });
  await nsEvent(rec.id, 'onboarded', `${user.email} onboarded ${b.name}`, {}, user.email);
  void provisionFirm(rec.id, user.email);
  return Response.json({ id: rec.id, sub: b.sub }, { status: 202 });
});
