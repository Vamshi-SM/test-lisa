// Which `ns` jobs the console may start, with arguments checked per command:
// a firm argument is a plain subdomain (never a path), versions are git
// commits, record ids are PocketBase ids, backups are that firm's S3 keys.
const SUB = /^[a-z][a-z0-9-]{1,30}[a-z0-9]$/;
const sub = (s) => SUB.test(s) && !s.includes('--');
const VERSION = /^[a-zA-Z0-9][a-zA-Z0-9._-]{1,39}$/;
const RECORD = /^[a-z0-9]{15}$/;
const KEY = (firm) => new RegExp(`^s3://[a-z0-9.-]+/nyayasetu/${firm}/(nightly|manual|pre-upgrade)/${firm}-[0-9]{8}-[0-9]{6}-(nightly|manual|pre-upgrade)\\.zip$`);
const PROJECT = /^[a-z][a-z0-9-]{4,28}[a-z0-9]$/;
const REGION = /^[a-z]+(?:-[a-z]+)*\d+$/;
const ZONE = /^[a-z]+(?:-[a-z]+)*\d-[a-z]$/;
const MACHINE = new Set(['e2-standard-4', 'e2-standard-8', 'e2-standard-16']);
const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function validGcpPayload(payload, recordId) {
  if (!payload || typeof payload !== 'object' || Array.isArray(payload)) return false;
  const expected = ['record_id', 'project_id', 'region', 'zone', 'firm_slug', 'firm_name', 'admin_name', 'admin_email', 'license', 'machine_type', 'boot_disk_gb', 'letsencrypt_email', 'retry'];
  if (Object.keys(payload).sort().join(',') !== expected.sort().join(',')) return false;
  const license = payload.license;
  return typeof payload.record_id === 'string' && payload.record_id === recordId
    && typeof payload.project_id === 'string'
    && PROJECT.test(payload.project_id)
    && typeof payload.region === 'string'
    && REGION.test(payload.region)
    && typeof payload.zone === 'string'
    && ZONE.test(payload.zone)
    && payload.zone.startsWith(`${payload.region}-`)
    && typeof payload.firm_slug === 'string'
    && sub(payload.firm_slug)
    && typeof payload.firm_name === 'string'
    && payload.firm_name.length >= 2 && payload.firm_name.length <= 200
    && typeof payload.admin_name === 'string'
    && payload.admin_name.length >= 1 && payload.admin_name.length <= 300
    && typeof payload.admin_email === 'string'
    && EMAIL.test(payload.admin_email)
    && typeof payload.machine_type === 'string'
    && MACHINE.has(payload.machine_type)
    && Number.isInteger(payload.boot_disk_gb) && payload.boot_disk_gb >= 100 && payload.boot_disk_gb <= 500
    && typeof payload.letsencrypt_email === 'string'
    && EMAIL.test(payload.letsencrypt_email)
    && license && Number.isInteger(license.seats) && license.seats >= 1 && license.seats <= 500
    && typeof license.expires_on === 'string' && (license.expires_on === '' || /^\d{4}-\d{2}-\d{2}$/.test(license.expires_on))
    && Number.isFinite(license.budget_inr) && license.budget_inr >= 0
    && license.budget_inr <= 100_000_000
    && Number.isFinite(license.inr_per_usd) && license.inr_per_usd > 0
    && license.inr_per_usd <= 1000
    && license.features && typeof license.features.voice === 'boolean' && typeof license.features.causelists === 'boolean'
    && Object.keys(license).sort().join(',') === 'budget_inr,expires_on,features,inr_per_usd,seats'
    && Object.keys(license.features).sort().join(',') === 'causelists,voice'
    && typeof payload.retry === 'boolean';
}

const RULES = {
  provision: (a) => a.length >= 1 && a.length <= 3 && sub(a[0]) && (a[1] === undefined || VERSION.test(a[1])) && (a[2] === undefined || RECORD.test(a[2])),
  upgrade: (a) => a.length >= 1 && a.length <= 2 && sub(a[0]) && (a[1] === undefined || VERSION.test(a[1])),
  rollback: (a) => a.length === 1 && sub(a[0]),
  backup: (a) => a.length === 2 && (a[0] === 'all' || sub(a[0])) && ['nightly', 'manual', 'pre-upgrade'].includes(a[1]),
  restore: (a) => a.length === 2 && sub(a[0]) && KEY(a[0]).test(a[1]),
  suspend: (a) => a.length === 1 && sub(a[0]),
  resume: (a) => a.length === 1 && sub(a[0]),
  // Only the console's retry, and only for the firm its own record started.
  destroy: (a) => a.length === 3 && sub(a[0]) && a[1] === '--only-if' && RECORD.test(a[2]),
  status: (a) => a.length === 0 || (a.length === 1 && a[0] === '--json'),
  'gcp-provision': (a, payload) => a.length === 1 && RECORD.test(a[0]) && validGcpPayload(payload, a[0]),
  attach: (a) => a.length === 0,
  versions: (a) => a.length === 0,
};

export function allowed(cmd, args, payload) {
  const rule = Object.prototype.hasOwnProperty.call(RULES, cmd) ? RULES[cmd] : null;
  if (cmd !== 'gcp-provision' && payload !== undefined) return false;
  return !!rule && Array.isArray(args) && args.every((x) => typeof x === 'string') && rule(args, payload);
}
