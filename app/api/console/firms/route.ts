// GET  /api/console/firms: every firm instance, plus server headroom.
// POST /api/console/firms: onboard a firm: record it, then provision in the background.
import { z } from 'zod';
import { adminPb, handle, HttpError } from '@/lib/os/server';
import { checkSub, jobJson, nsEvent, runJob, takenSubs, withServer, type ServerStatus } from '@/lib/os/console';
import { LicenseSchema } from '@/lib/os/license';
import { FirmDeploymentSchema } from '@/lib/os/gcp-deployment';
import { provisionFirm } from '@/lib/os/console-flow';
import { requireConsoleAdmin } from '../_auth';

const Body = z.object({
  name: z.string().trim().min(2).max(200),
  sub: z.string().trim().toLowerCase(),
  admin: z.object({ name: z.string().trim().min(1).max(300), email: z.string().trim().toLowerCase().email().max(300) }),
  license: LicenseSchema,
  deployment: FirmDeploymentSchema,
});

export const GET = handle(async (req: Request) => {
  await requireConsoleAdmin(req);
  const pb = await adminPb();
  const firms = await pb.collection('ns_firms').getFullList<any>({ sort: 'name', filter: 'status != "destroyed"' });
  let server: ServerStatus | null = null;
  try { server = jobJson(await runJob('status', ['--json'], 60_000)); } catch { /* provisioner busy or down */ }
  return Response.json({ firms: withServer(firms.map(({ console_key: _consoleKey, ...f }) => f), server), server });
});

export const POST = handle(async (req: Request) => {
  const { user } = await requireConsoleAdmin(req);
  const parsed = Body.safeParse(await req.json().catch(() => ({})));
  if (!parsed.success) throw new HttpError(400, parsed.error.issues[0]?.message || 'Check the form');
  const b = parsed.data;
  const gcp = b.deployment.mode === 'gcp' ? b.deployment.gcp : null;
  if (gcp && !/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(process.env.NS_GCP_DEPLOYER_SERVICE_ACCOUNT || '')) {
    throw new HttpError(503, 'Dedicated GCP provisioning is not configured on the central console');
  }
  if (gcp && !/^[a-z0-9][a-z0-9.-]{1,61}[a-z0-9]$/.test(process.env.NS_GCP_TERRAFORM_STATE_BUCKET || '')) {
    throw new HttpError(503, 'The central Terraform state bucket is not configured');
  }
  const pb = await adminPb();
  let server: ServerStatus | null = null;
  if (!gcp) {
    try { server = jobJson(await runJob('status', ['--json'], 60_000)); } catch { throw new HttpError(503, 'The provisioner is busy; try again in a minute'); }
  }
  const existing = await pb.collection('ns_firms').getFullList<any>({ fields: 'sub,project_id,deployment_mode,status', filter: 'status != "destroyed"' });
  const taken = takenSubs(existing, server);
  const why = checkSub(b.sub, taken);
  if (why) throw new HttpError(400, why);
  if (gcp && existing.some((f) => f.deployment_mode === 'gcp' && f.project_id === gcp.project_id)) {
    throw new HttpError(409, 'This GCP project already has a firm deployment in the console');
  }
  const rec = await pb.collection('ns_firms').create({
    sub: b.sub,
    name: b.name,
    server: gcp ? `gcp:${gcp.project_id}` : 'india-1',
    deployment_mode: b.deployment.mode,
    project_id: gcp?.project_id || '',
    region: gcp?.region || '',
    zone: gcp?.zone || '',
    machine_type: gcp?.machine_type || '',
    boot_disk_gb: gcp?.boot_disk_gb || 0,
    letsencrypt_email: gcp?.letsencrypt_email || '',
    status: 'provisioning',
    auto_upgrade: false,
    license: b.license,
    admin_name: b.admin.name,
    admin_email: b.admin.email,
  });
  await nsEvent(rec.id, 'onboarded', `${user.email} onboarded ${b.name}`, {}, user.email);
  void provisionFirm(rec.id, user.email);
  return Response.json({ id: rec.id, sub: b.sub }, { status: 202 });
});
