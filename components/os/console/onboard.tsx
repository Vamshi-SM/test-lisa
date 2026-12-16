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
import { Field, Toggle, selectCls } from '@/components/os/platform/fields';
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
  const [deploymentMode, setDeploymentMode] = React.useState<'gcp' | 'shared'>('gcp');
  const [projectId, setProjectId] = React.useState('');
  const [region, setRegion] = React.useState('asia-south1');
  const [zone, setZone] = React.useState('asia-south1-a');
  const [machineType, setMachineType] = React.useState('e2-standard-8');
  const [bootDiskGb, setBootDiskGb] = React.useState(100);
  const [certificateEmail, setCertificateEmail] = React.useState('');
  const [deploymentConfirmed, setDeploymentConfirmed] = React.useState(false);
  const [deployer, setDeployer] = React.useState<{ service_account: string; state_bucket_configured: boolean } | null>(null);
  const [busy, setBusy] = React.useState(false);
  const [error, setError] = React.useState('');

  React.useEffect(() => { if (!subTouched) setSub(suggest(name)); }, [name, subTouched]);
  React.useEffect(() => {
    void consoleApi<{ service_account: string; state_bucket_configured: boolean }>('/deployer')
      .then(setDeployer)
      .catch((err) => setError(err?.message || 'Could not load deployment configuration'));
  }, []);
  const subError = sub && (!SUB_RE.test(sub) || sub.includes('--')) ? 'Use 3 to 32 lowercase letters, digits or single dashes, starting with a letter' : '';

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    setBusy(true); setError('');
    try {
      await consoleApi('/firms', { json: {
        name,
        sub,
        admin,
        license: { seats, expires_on: expires, budget_inr: budget, inr_per_usd: 84, features: { voice, causelists } },
        deployment: deploymentMode === 'gcp'
          ? {
            mode: 'gcp',
            gcp: {
              project_id: projectId,
              region,
              zone,
              machine_type: machineType,
              boot_disk_gb: bootDiskGb,
              letsencrypt_email: certificateEmail || admin.email,
            },
          }
          : { mode: 'shared' },
      } });
      toast.success(`${name} is starting${deploymentMode === 'gcp' ? ' in its GCP project' : ''}.`);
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
        <Field label={deploymentMode === 'gcp' ? 'Firm slug' : 'Address'} hint={subError || (deploymentMode === 'shared' ? `https://${sub || 'firm'}.${DOMAIN_ROOT}` : 'The dedicated VM address is generated after deployment.')}>
          <div className="flex items-center rounded-lg border bg-card focus-within:ring-2 focus-within:ring-ring/30">
            <input required value={sub} onChange={(e) => { setSubTouched(true); setSub(e.target.value.toLowerCase().replace(/[^a-z0-9-]/g, '')); }} aria-label="Subdomain" className="h-9 min-w-0 flex-1 bg-transparent px-3 text-sm outline-none" />
            {deploymentMode === 'shared' && <span className="shrink-0 pr-3 text-sm text-muted-foreground">.{DOMAIN_ROOT}</span>}
          </div>
        </Field>
      </Panel>
      <Panel className="space-y-4 p-5">
        <SectionTitle>Deployment</SectionTitle>
        <fieldset className="space-y-3">
          <legend className="sr-only">Deployment location</legend>
          <label className="flex items-start gap-3 rounded-lg border p-3">
            <input type="radio" name="deployment-mode" value="gcp" checked={deploymentMode === 'gcp'} onChange={() => setDeploymentMode('gcp')} className="mt-1" />
            <span>
              <span className="block text-sm font-medium">Dedicated VM in the firm&apos;s GCP project</span>
              <span className="block text-xs text-muted-foreground">The firm owns the project and pays its Google Cloud costs. Recommended for data isolation.</span>
            </span>
          </label>
          <label className="flex items-start gap-3 rounded-lg border p-3">
            <input type="radio" name="deployment-mode" value="shared" checked={deploymentMode === 'shared'} onChange={() => setDeploymentMode('shared')} className="mt-1" />
            <span>
              <span className="block text-sm font-medium">Existing India server</span>
              <span className="block text-xs text-muted-foreground">Use the current shared-host provisioning flow.</span>
            </span>
          </label>
        </fieldset>
        {deploymentMode === 'gcp' && (
          <>
            <div className="rounded-lg border bg-muted/30 p-3 text-[13px]">
              <p className="font-medium">Before starting</p>
              <p className="mt-1 text-muted-foreground">The existing project must have billing enabled and the Compute Engine and Secret Manager APIs enabled. Its owner must grant this central deployment identity the project-scoped permissions to provision the VM and its secrets.</p>
              <p className="mt-2 break-all"><span className="text-muted-foreground">Central deployment identity: </span>{deployer?.service_account || 'Not configured'}</p>
              {!deployer?.state_bucket_configured && <p className="mt-1 text-blocked">The central Terraform state bucket is not configured; ask the platform operator to finish setup.</p>}
              <p className="mt-2 text-muted-foreground">No service-account key is collected here. The VM, disk, egress, and secret storage are billed to the firm&apos;s project.</p>
            </div>
            <div className="grid gap-4 sm:grid-cols-2">
              <Field label="Firm&apos;s GCP project ID" hint="An existing project ID, not an account email.">
                <Input required value={projectId} onChange={(e) => setProjectId(e.target.value.trim())} placeholder="firm-production-123" />
              </Field>
              <Field label="Certificate contact email" hint="Defaults to the first admin's email.">
                <Input type="email" value={certificateEmail} onChange={(e) => setCertificateEmail(e.target.value)} placeholder={admin.email || 'ops@example.com'} />
              </Field>
              <Field label="Region">
                <Input required value={region} onChange={(e) => setRegion(e.target.value.trim())} placeholder="asia-south1" />
              </Field>
              <Field label="Zone" hint="Must be in the selected region.">
                <Input required value={zone} onChange={(e) => setZone(e.target.value.trim())} placeholder="asia-south1-a" />
              </Field>
              <Field label="VM size">
                <select className={selectCls} value={machineType} onChange={(e) => setMachineType(e.target.value)}>
                  <option value="e2-standard-4">e2-standard-4</option>
                  <option value="e2-standard-8">e2-standard-8 (recommended)</option>
                  <option value="e2-standard-16">e2-standard-16</option>
                </select>
              </Field>
              <Field label="Boot disk (GB)" hint="100–500 GB, balanced persistent disk.">
                <Input required type="number" min={100} max={500} step={1} value={bootDiskGb} onChange={(e) => setBootDiskGb(Number(e.target.value))} />
              </Field>
            </div>
            <label className="flex items-start gap-2 text-[13px]">
              <input required type="checkbox" checked={deploymentConfirmed} onChange={(e) => setDeploymentConfirmed(e.target.checked)} className="mt-0.5" />
              <span>I confirm that the target project is authorized for deployment and accept that Google Cloud charges for the resources created there.</span>
            </label>
          </>
        )}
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
        <Button type="submit" disabled={busy || !!subError || !sub || (deploymentMode === 'gcp' && (!deployer || !deployer.service_account || !deployer.state_bucket_configured || !deploymentConfirmed))}>{busy && <Loader2 className="animate-spin" />}Start the instance</Button>
      </div>
    </form>
  );
}
