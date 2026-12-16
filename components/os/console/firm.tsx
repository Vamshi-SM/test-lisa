'use client';
// Nyaya Setu console: one firm. Its license, people, usage, version and
// backups, and the history of everything the console did to it.
import * as React from 'react';
import Link from 'next/link';
import { ArrowLeft, ExternalLink, Loader2, RefreshCw } from 'lucide-react';
import { toast } from 'sonner';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { PageHeader, Panel, Pill, SectionTitle, Stat } from '@/components/os/ui';
import { DataTable, ErrorNote, StatGrid } from '@/components/os/admin/shared';
import { Field, Toggle, selectCls } from '@/components/os/platform/fields';
import { ago } from '@/components/os/platform/api';
import { consoleApi, DOMAIN_ROOT, inr, NeedsCode, type License, type NsFirm } from './api';
import { spendInr, STATUS } from './firms';

interface Detail { firm: NsFirm; events: { id: string; kind: string; summary: string; created: string; by: string; detail?: any }[]; people: { people?: any[]; invites?: any[]; error?: string } | null }

export function ConsoleFirm({ sub }: { sub: string }) {
  const [d, setD] = React.useState<Detail | null>(null);
  const [error, setError] = React.useState('');
  const [busy, setBusy] = React.useState('');
  const load = React.useCallback(async () => {
    try { setD(await consoleApi(`/firms/${sub}`)); setError(''); }
    catch (e: any) { if (!(e instanceof NeedsCode)) setError(e?.message || 'Could not load'); }
  }, [sub]);
  React.useEffect(() => { void load(); }, [load]);
  // A job is running while its latest event is a .started one (the newest event comes first).
  const working = d?.firm.status === 'provisioning' || !!d?.events[0]?.kind.endsWith('.started');
  const locked = !!busy || working;
  React.useEffect(() => {
    if (!working) return;
    const t = window.setInterval(load, 5000);
    return () => window.clearInterval(t);
  }, [working, load]);

  const act = async (action: string, json: unknown = {}, done = '') => {
    setBusy(action);
    try { await consoleApi(`/firms/${sub}/${action}`, { json }); if (done) toast.success(done); await load(); }
    catch (e: any) { toast.error(e?.message || 'That did not work'); }
    finally { setBusy(''); }
  };

  if (error) return <ErrorNote message={error} />;
  if (!d) return <div className="grid place-items-center py-20"><Loader2 className="size-5 animate-spin text-muted-foreground" /></div>;
  const f = d.firm;
  const u = f.usage || {};
  const invite = d.events.find((e) => e.kind === 'provision.firm')?.detail?.invite_link;
  const firmUrl = f.firm_url || (f.deployment_mode === 'shared' ? `https://${f.sub}.${DOMAIN_ROOT}` : '');

  return (
    <div className="space-y-6">
      <Link href="/console" className="inline-flex items-center gap-1 text-[13px] text-muted-foreground hover:text-foreground"><ArrowLeft className="size-3.5" />Firms</Link>
      <PageHeader
        title={f.name}
        meta={<span className="inline-flex flex-wrap items-center gap-2"><Pill tone={STATUS[f.status].tone}>{STATUS[f.status].label}</Pill>{firmUrl ? <a href={firmUrl} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1 hover:underline">{firmUrl.replace(/^https:\/\//, '')}<ExternalLink className="size-3" /></a> : <span className="text-muted-foreground">{f.project_id} · {f.region}/{f.zone}</span>}</span>}
        actions={<Button size="sm" variant="ghost" onClick={load} aria-label="Refresh"><RefreshCw /></Button>}
      />
      {f.status === 'provisioning' && <Panel className="flex items-center gap-3 p-4 text-[13.5px]"><Loader2 className="size-4 animate-spin" />{f.deployment_mode === 'gcp' ? `Creating the VM and firm services in ${f.project_id}. This can take 30–60 minutes; you can leave this page.` : 'Starting the instance: containers, then the firm and its admin. This takes a few minutes; you can leave this page.'}</Panel>}
      {f.status === 'failed' && (
        <Panel className="space-y-3 p-4">
          <ErrorNote message={f.last_error || 'Provisioning failed'} />
          <Button size="sm" onClick={() => act('retry', {}, 'Trying again')} disabled={!!busy}>{busy === 'retry' && <Loader2 className="animate-spin" />}{f.deployment_mode === 'gcp' ? 'Resume deployment' : 'Clean up and try again'}</Button>
        </Panel>
      )}
      {f.deployment_mode === 'gcp' && (
        <Panel className="space-y-3 p-5">
          <SectionTitle>Dedicated GCP deployment</SectionTitle>
          <dl className="grid gap-3 text-[13px] sm:grid-cols-2">
            <div><dt className="text-muted-foreground">Project</dt><dd className="mt-0.5">{f.project_id}</dd></div>
            <div><dt className="text-muted-foreground">Region / zone</dt><dd className="mt-0.5">{f.region} / {f.zone}</dd></div>
            <div><dt className="text-muted-foreground">VM size</dt><dd className="mt-0.5">{f.machine_type}, {f.boot_disk_gb} GB disk</dd></div>
            <div><dt className="text-muted-foreground">Instance</dt><dd className="mt-0.5">{f.instance_name || 'Provisioning'}</dd></div>
            <div><dt className="text-muted-foreground">External IP</dt><dd className="mt-0.5">{f.external_ip || 'Provisioning'}</dd></div>
            {firmUrl && <div><dt className="text-muted-foreground">Firm URL</dt><dd className="mt-0.5 break-all"><a href={firmUrl} target="_blank" rel="noreferrer" className="underline">{firmUrl}</a></dd></div>}
          </dl>
        </Panel>
      )}
      {invite && f.status === 'active' && (
        <Panel className="space-y-1 p-4 text-[13px]">
          <div className="font-medium">Invitation for {f.admin_name}</div>
          <p className="text-muted-foreground">Emailed to {f.admin_email}. If it did not arrive, send this link (one use, 7 days):</p>
          <code className="block select-all break-all rounded bg-muted px-2 py-1 text-[12px]">{invite}</code>
        </Panel>
      )}

      <StatGrid>
        <Stat label="AI this month" value={inr(spendInr(f))} hint={f.license?.budget_inr ? `of ${inr(f.license.budget_inr)}` : 'no cap'} tone={u.hold === 'budget' ? 'judgment' : undefined} />
        <Stat label="People" value={`${u.active_people ?? 0} of ${f.license?.seats ?? '?'}`} hint={u.invited ? `${u.invited} invited` : undefined} />
        <Stat label="Cases" value={u.cases ?? '·'} hint={u.documents != null ? `${u.documents} documents` : undefined} />
        <Stat label="Voice and transcription" value={`${Math.round((u.voice_minutes || 0) + (u.transcribe_minutes || 0))} min`} hint={f.usage_at ? `updated ${ago(f.usage_at)}` : undefined} />
      </StatGrid>
      {u.hold && <ErrorNote message={u.hold_message} />}

      {f.status !== 'provisioning' && f.status !== 'failed' && <LicenseForm firm={f} busy={busy === 'license'} onSave={(l) => act('license', l, 'License saved')} />}

      {f.deployment_mode !== 'gcp' && <Panel className="space-y-3 p-5">
        <SectionTitle>Version and backups</SectionTitle>
        <div className="grid gap-3 text-[13.5px] sm:grid-cols-2">
          <div>Running <code className="text-xs">{f.version || '·'}</code>{f.previous_version && <span className="text-muted-foreground"> (was <code className="text-xs">{f.previous_version}</code>)</span>}</div>
          <div className="text-muted-foreground">Last backup: {f.last_backup ? ago(f.last_backup.split(' ')[0]) : 'not yet'} · nightly at 1:30</div>
        </div>
        <Toggle checked={f.auto_upgrade} onChange={(on) => act('auto-upgrade', { on }, on ? 'Auto-upgrade on' : 'Auto-upgrade off')} title="Auto-upgrade" body="Move to each new version at 2:00 India time, with a backup first." />
        <div className="flex flex-wrap gap-2">
          <Button size="sm" variant="outline" disabled={locked || f.status !== 'active'} onClick={() => act('upgrade', {}, 'Upgrade started: backup first')}>Upgrade to newest</Button>
          <Button size="sm" variant="outline" disabled={locked || !f.previous_version} onClick={() => { if (window.confirm(`Roll ${f.name} back to ${f.previous_version}? Data returns to the backup taken before the upgrade.`)) void act('rollback', {}, 'Rollback started'); }}>Roll back</Button>
          <Button size="sm" variant="outline" disabled={locked || f.status !== 'active'} onClick={() => act('backup', {}, 'Backup started')}>Back up now</Button>
          {f.status === 'active' && <Button size="sm" variant="ghost" disabled={locked} onClick={() => { if (window.confirm(`Suspend ${f.name}? Its site stops until you resume it. Data is kept.`)) void act('suspend', {}, 'Suspending'); }}>Suspend</Button>}
          {f.status === 'suspended' && <Button size="sm" disabled={locked} onClick={() => act('resume', {}, 'Resuming')}>Resume</Button>}
        </div>
      </Panel>}

      {d.people && <People firm={f} data={d.people} busy={busy} act={act} />}

      <Panel className="p-5">
        <SectionTitle>History</SectionTitle>
        <ol className="mt-2 space-y-2 text-[13px]">
          {d.events.map((e) => (
            <li key={e.id} className="flex gap-3"><span className="w-28 shrink-0 text-muted-foreground">{ago(e.created)}</span><span>{e.summary}{e.by && <span className="text-muted-foreground"> · {e.by}</span>}</span></li>
          ))}
        </ol>
      </Panel>
    </div>
  );
}

function LicenseForm({ firm, busy, onSave }: { firm: NsFirm; busy: boolean; onSave: (l: License) => void }) {
  const [l, setL] = React.useState<License>(firm.license || { seats: 5, expires_on: '', budget_inr: 0, inr_per_usd: 84, features: { voice: true, causelists: true } });
  return (
    <Panel className="space-y-4 p-5">
      <SectionTitle>License</SectionTitle>
      <div className="grid gap-4 sm:grid-cols-3">
        <Field label="Seats"><Input type="number" min={1} max={500} value={l.seats} onChange={(e) => setL({ ...l, seats: Number(e.target.value) })} /></Field>
        <Field label="Valid until" hint="Empty for no end date"><Input type="date" value={l.expires_on} onChange={(e) => setL({ ...l, expires_on: e.target.value })} /></Field>
        <Field label="AI budget a month (₹)" hint="0 for no cap"><Input type="number" min={0} step={500} value={l.budget_inr} onChange={(e) => setL({ ...l, budget_inr: Number(e.target.value) })} /></Field>
      </div>
      <Toggle checked={l.features.voice} onChange={(v) => setL({ ...l, features: { ...l.features, voice: v } })} title="Voice" body="Talk to Nyaya Setu in English, Telugu or Hindi." />
      <Toggle checked={l.features.causelists} onChange={(v) => setL({ ...l, features: { ...l.features, causelists: v } })} title="Cause lists" body="Telangana and Andhra Pradesh High Court lists and the 6:30 morning summary." />
      <div className="flex justify-end"><Button size="sm" disabled={busy} onClick={() => onSave(l)}>{busy && <Loader2 className="animate-spin" />}Save license</Button></div>
    </Panel>
  );
}

const ROLES = [['admin', 'Admin'], ['partner', 'Partner'], ['associate', 'Associate'], ['paralegal', 'Paralegal']] as const;

function People({ firm, data, busy, act }: { firm: NsFirm; data: NonNullable<Detail['people']>; busy: string; act: (a: string, j?: unknown, done?: string) => Promise<void> }) {
  const [p, setP] = React.useState({ name: '', email: '', role: 'associate' });
  if (data.error) return <ErrorNote message={`People: ${data.error}`} />;
  const people = data.people || [];
  return (
    <Panel className="space-y-4 p-5">
      <SectionTitle>People</SectionTitle>
      {!!people.length && (
        <DataTable>
          <thead><tr><th>Name</th><th>Email</th><th>Role</th><th></th></tr></thead>
          <tbody>
            {people.map((x) => (
              <tr key={x.id}>
                <td className="font-medium">{x.name}</td><td className="text-muted-foreground">{x.email}</td><td className="capitalize">{x.role}</td>
                <td className="text-right">
                  <Button size="sm" variant="ghost" disabled={!!busy} onClick={() => act('person-state', { id: x.id, disabled: !x.disabled }, x.disabled ? 'Reactivated' : 'Deactivated')}>{x.disabled ? 'Reactivate' : 'Deactivate'}</Button>
                </td>
              </tr>
            ))}
            {(data.invites || []).map((x) => <tr key={x.id}><td>{x.name}</td><td className="text-muted-foreground">{x.email}</td><td className="capitalize">{x.role}</td><td className="text-right text-xs text-muted-foreground">invited</td></tr>)}
          </tbody>
        </DataTable>
      )}
      {people.some((x) => x.disabled) && <p className="text-xs text-muted-foreground">Deactivated people cannot sign in and get no email. Reactivate someone, then they set a password with Forgot password on the sign-in page.</p>}
      <form className="grid gap-3 sm:grid-cols-[1fr_1fr_9rem_auto]" onSubmit={(e) => { e.preventDefault(); void act('person', p, `Invited ${p.name}`).then(() => setP({ name: '', email: '', role: 'associate' })); }}>
        <Input required placeholder="Name" value={p.name} onChange={(e) => setP({ ...p, name: e.target.value })} aria-label="Name" />
        <Input required type="email" placeholder="Email" value={p.email} onChange={(e) => setP({ ...p, email: e.target.value })} aria-label="Email" />
        <select className={selectCls} value={p.role} onChange={(e) => setP({ ...p, role: e.target.value })} aria-label="Role">{ROLES.map(([v, label]) => <option key={v} value={v}>{label}</option>)}</select>
        <Button type="submit" size="sm" className="h-9" disabled={!!busy || firm.status !== 'active'}>{busy === 'person' && <Loader2 className="animate-spin" />}Invite</Button>
      </form>
    </Panel>
  );
}
