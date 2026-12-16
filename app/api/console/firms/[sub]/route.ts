// GET /api/console/firms/:sub: the firm, its history and its people.
import { adminPb, handle, HttpError } from '@/lib/os/server';
import { instanceApi } from '@/lib/os/console';
import { requireConsoleAdmin } from '../../_auth';

export const GET = handle(async (req: Request, ctx: { params: Promise<{ sub: string }> }) => {
  await requireConsoleAdmin(req);
  const { sub } = await ctx.params;
  const pb = await adminPb();
  const f = await pb.collection('ns_firms').getFirstListItem<any>(pb.filter('sub = {:s}', { s: sub })).catch(() => null);
  if (!f) throw new HttpError(404, 'No such firm');
  const events = await pb.collection('ns_events').getList<any>(1, 60, { filter: pb.filter('firm = {:f}', { f: f.id }), sort: '-created' });
  let people: any = null;
  if (f.status === 'active' && f.console_key) {
    people = await instanceApi(f.sub, f.console_key, '/people', {
      timeoutMs: 15_000,
      baseUrl: f.deployment_mode === 'gcp' ? f.firm_url : undefined,
    }).catch((e) => ({ error: e.message }));
  }
  const { console_key: _consoleKey, ...firm } = f;
  return Response.json({ firm, events: events.items.map((e) => ({ ...e, detail: e.kind === 'provision.firm' ? e.detail : undefined })), people });
});
