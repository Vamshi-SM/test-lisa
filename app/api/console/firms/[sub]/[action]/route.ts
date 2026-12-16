// POST /api/console/firms/:sub/:action
//   license      body: License         set seats, expiry, budget, features (applied at once)
//   person       body: {name,email,role} invite one more person (within seats)
//   person-state body: {id, disabled}   deactivate or reactivate a person
//   auto-upgrade body: {on}
//   upgrade      body: {version?}       backup, then the newest (or that) version
//   rollback | backup | suspend | resume | retry
// Long actions run in the background; the page follows ns_events.
import { z } from 'zod';
import { adminPb, handle, HttpError } from '@/lib/os/server';
import { instanceApi, nsEvent } from '@/lib/os/console';
import { LicenseSchema } from '@/lib/os/license';
import { firmJob, provisionFirm } from '@/lib/os/console-flow';
import { requireConsoleAdmin } from '../../../_auth';

const ROLES = ['partner', 'associate', 'paralegal', 'knowledge', 'admin'] as const;

export const POST = handle(async (req: Request, ctx: { params: Promise<{ sub: string; action: string }> }) => {
  const { user } = await requireConsoleAdmin(req);
  const { sub, action } = await ctx.params;
  const pb = await adminPb();
  const f = await pb.collection('ns_firms').getFirstListItem<any>(pb.filter('sub = {:s}', { s: sub })).catch(() => null);
  if (!f) throw new HttpError(404, 'No such firm');
  const body = await req.json().catch(() => ({}));
  const live = () => { if (f.status !== 'active' || !f.console_key) throw new HttpError(409, `${f.name} is ${f.status}`); };

  switch (action) {
    case 'license': {
      live();
      const l = LicenseSchema.parse(body);
      await instanceApi(f.sub, f.console_key, '/license', { method: 'PUT', json: l, baseUrl: f.deployment_mode === 'gcp' ? f.firm_url : undefined });
      await pb.collection('ns_firms').update(f.id, { license: l });
      await nsEvent(f.id, 'license', `License: ${l.seats} seats, until ${l.expires_on || 'no end date'}, ₹${l.budget_inr.toLocaleString('en-IN')} a month, voice ${l.features.voice ? 'on' : 'off'}, cause lists ${l.features.causelists ? 'on' : 'off'}`, {}, user.email);
      return Response.json({ ok: true });
    }
    case 'person': {
      live();
      const p = z.object({ name: z.string().trim().min(1).max(300), email: z.string().trim().toLowerCase().email(), role: z.enum(ROLES) }).parse(body);
      const r = await instanceApi<{ link: string; emailed: boolean }>(f.sub, f.console_key, '/people', { json: p, baseUrl: f.deployment_mode === 'gcp' ? f.firm_url : undefined });
      await nsEvent(f.id, 'person.invited', `Invited ${p.name} <${p.email}> as ${p.role}${r.emailed ? '' : ' (email not sent)'}`, {}, user.email);
      return Response.json(r);
    }
    case 'person-state': {
      live();
      const p = z.object({ id: z.string().min(5).max(40), disabled: z.boolean() }).parse(body);
      await instanceApi(f.sub, f.console_key, `/people/${p.id}`, { method: 'PATCH', json: { disabled: p.disabled }, baseUrl: f.deployment_mode === 'gcp' ? f.firm_url : undefined });
      await nsEvent(f.id, p.disabled ? 'person.deactivated' : 'person.reactivated', `${p.disabled ? 'Deactivated' : 'Reactivated'} a person`, {}, user.email);
      return Response.json({ ok: true });
    }
    case 'auto-upgrade': {
      if (f.deployment_mode === 'gcp') throw new HttpError(409, 'Automatic upgrades are not available for dedicated GCP deployments yet');
      const on = z.object({ on: z.boolean() }).parse(body).on;
      await pb.collection('ns_firms').update(f.id, { auto_upgrade: on });
      await nsEvent(f.id, 'auto-upgrade', `Auto-upgrade ${on ? 'on' : 'off'}`, {}, user.email);
      return Response.json({ ok: true });
    }
    case 'upgrade': case 'rollback': case 'backup': case 'suspend': case 'resume': {
      if (f.deployment_mode === 'gcp') throw new HttpError(409, 'Instance lifecycle actions are not available for dedicated GCP deployments yet');
      const version = action === 'upgrade' ? z.object({ version: z.string().regex(/^[a-f0-9]{7,40}$/).optional() }).parse(body).version || '' : '';
      void firmJob(f.id, action, user.email, version);
      return Response.json({ started: action }, { status: 202 });
    }
    case 'retry': {
      if (f.status !== 'failed') throw new HttpError(409, 'Only a failed firm can be retried');
      await pb.collection('ns_firms').update(f.id, { status: 'provisioning' });
      void provisionFirm(f.id, user.email, true);
      return Response.json({ started: 'provision' }, { status: 202 });
    }
    default:
      throw new HttpError(404, 'No such action');
  }
});
