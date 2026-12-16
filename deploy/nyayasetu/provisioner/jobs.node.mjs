import assert from 'node:assert/strict';
import test from 'node:test';
import { allowed } from './jobs.mjs';

const recordId = 'abcdefghijklmno';
const payload = {
  record_id: recordId,
  project_id: 'firm-production-123',
  region: 'asia-south1',
  zone: 'asia-south1-a',
  firm_slug: 'medha-law',
  firm_name: 'Medha Law',
  admin_name: 'Firm Admin',
  admin_email: 'admin@example.com',
  license: {
    seats: 5,
    expires_on: '2027-01-31',
    budget_inr: 10000,
    inr_per_usd: 84,
    features: { voice: true, causelists: true },
  },
  machine_type: 'e2-standard-8',
  boot_disk_gb: 100,
  letsencrypt_email: 'admin@example.com',
  retry: false,
};

test('allows a validated dedicated GCP provisioning job', () => {
  assert.equal(allowed('gcp-provision', [recordId], payload), true);
});

test('rejects unsafe or inconsistent GCP job inputs', () => {
  assert.equal(allowed('gcp-provision', ['../../etc/passwd'], payload), false);
  assert.equal(allowed('gcp-provision', [recordId], { ...payload, zone: 'us-central1-a' }), false);
  assert.equal(allowed('gcp-provision', [recordId], { ...payload, machine_type: 'n2-highmem-128' }), false);
  assert.equal(allowed('gcp-provision', [recordId], { ...payload, boot_disk_gb: 501 }), false);
  assert.equal(allowed('gcp-provision', [recordId], { ...payload, extra: 'unexpected' }), false);
});

test('rejects job payloads on legacy commands', () => {
  assert.equal(allowed('status', ['--json'], payload), false);
});
