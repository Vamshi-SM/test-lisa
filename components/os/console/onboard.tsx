'use client';
// Nyaya Setu console: onboard a firm. One form: who the firm is, where it lives,
// who its first admin is, and its license. Submitting starts its private instance.
import * as React from 'react';
import { useRouter } from 'next/navigation';
import { Loader2 } from 'lucide-react';
import { toast } from 'sonner';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { PageHeader, Panel, SectionTitle } from '@/components/os/ui';
import { ErrorNote } from '@/components/os/admin/shared';
import { Field, Toggle } from '@/components/os/platform/fields';
import { consoleApi, DOMAIN_ROOT } from './api';

const SUB_RE = /^[a-z][a-z0-9-]{1,30}[a-z0-9]$/;
const suggest = (name: string) => name.toLowerCase().replace(/[^a-z0-9]/g, '').replace(/^[0-9]+/, '').slice(0, 24);
const inThreeMonths = () => { const d = new Date(); d.setMonth(d.getMonth() + 3); return d.toISOString().slice(0, 10); };

export function ConsoleOnboard() {
  const router = useRouter();
  const [name, setName] = React.useState('');
  const [sub, setSub] = React.useState('');
  const [subTouched, setSubTouched] = React.useState(false);
  const [admin, setAdmin] = React.useState({ name: '', email: '' });
  const [seats, setSeats] = React.useState(5);
  const [expires, setExpires] = React.useState(inThreeMonths());
  const [budget, setBudget] = React.useState(10000);
  const [voice, setVoice] = React.useState(true);
  const [causelists, setCauselists] = React.useState(true);
  const [busy, setBusy] = React.useState(false);
  const [error, setError] = React.useState('');

  React.useEffect(() => { if (!subTouched) setSub(suggest(name)); }, [name, subTouched]);
  const subError = sub && (!SUB_RE.test(sub) || sub.includes('--')) ? 'Use 3 to 32 lowercase letters, digits or single dashes, starting with a letter' : '';

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    setBusy(true); setError('');
    try {
      await consoleApi('/firms', { json: { name, sub, admin, license: { seats, expires_on: expires, budget_inr: budget, inr_per_usd: 84, features: { voice, causelists } } } });
      toast.success(`${name} is starting. This takes a few minutes.`);
      router.push(`/console/firms/${sub}`);
    } catch (err: any) { setError(err?.message || 'Could not onboard the firm'); setBusy(false); }
  };

  return (
    <form onSubmit={submit} className="mx-auto max-w-2xl space-y-6">
      <PageHeader title="Onboard a firm" meta="The firm gets its own private instance: its own database, files and address." />
      {error && <ErrorNote message={error} />}
      <Panel className="space-y-4 p-5">
        <SectionTitle>Firm</SectionTitle>
        <Field label="Firm name"><Input required minLength={2} value={name} onChange={(e) => setName(e.target.value)} placeholder="Medha's Law" autoFocus /></Field>
        <Field label="Address" hint={subError || `https://${sub || 'firm'}.${DOMAIN_ROOT}`}>
          <div className="flex items-center rounded-lg border bg-card focus-within:ring-2 focus-within:ring-ring/30">
            <input required value={sub} onChange={(e) => { setSubTouched(true); setSub(e.target.value.toLowerCase().replace(/[^a-z0-9-]/g, '')); }} aria-label="Subdomain" className="h-9 min-w-0 flex-1 bg-transparent px-3 text-sm outline-none" />
            <span className="shrink-0 pr-3 text-sm text-muted-foreground">.{DOMAIN_ROOT}</span>
          </div>
        </Field>
      </Panel>
      <Panel className="space-y-4 p-5">
        <SectionTitle>First admin</SectionTitle>
        <div className="grid gap-4 sm:grid-cols-2">
          <Field label="Name"><Input required value={admin.name} onChange={(e) => setAdmin({ ...admin, name: e.target.value })} /></Field>
          <Field label="Email" hint="Gets the invitation to set a password."><Input required type="email" value={admin.email} onChange={(e) => setAdmin({ ...admin, email: e.target.value })} /></Field>
        </div>
      </Panel>
      <Panel className="space-y-4 p-5">
        <SectionTitle>License</SectionTitle>
        <div className="grid gap-4 sm:grid-cols-3">
          <Field label="Seats"><Input required type="number" min={1} max={500} value={seats} onChange={(e) => setSeats(Number(e.target.value))} /></Field>
          <Field label="Valid until"><Input type="date" value={expires} onChange={(e) => setExpires(e.target.value)} /></Field>
          <Field label="AI budget a month (₹)" hint="0 for no cap"><Input type="number" min={0} step={500} value={budget} onChange={(e) => setBudget(Number(e.target.value))} /></Field>
        </div>
        <Toggle checked={voice} onChange={setVoice} title="Voice" body="Talk to Nyaya Setu in English, Telugu or Hindi." />
        <Toggle checked={causelists} onChange={setCauselists} title="Cause lists" body="Telangana and Andhra Pradesh High Court lists each evening and at 7:00, with the 6:30 morning summary." />
      </Panel>
      <div className="flex justify-end gap-2">
        <Button type="button" variant="ghost" onClick={() => router.push('/console')}>Cancel</Button>
        <Button type="submit" disabled={busy || !!subError || !sub}>{busy && <Loader2 className="animate-spin" />}Start the instance</Button>
      </div>
    </form>
  );
}
