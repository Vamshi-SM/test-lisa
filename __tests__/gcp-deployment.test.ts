import { describe, expect, it } from 'vitest';
import { FirmDeploymentSchema, GcpDeploymentSchema } from '@/lib/os/gcp-deployment';

const gcp = {
  project_id: 'firm-production-123',
  region: 'asia-south1',
  zone: 'asia-south1-a',
  machine_type: 'e2-standard-8',
  boot_disk_gb: 100,
  letsencrypt_email: 'admin@example.com',
};

describe('firm GCP deployment inputs', () => {
  it('accepts a valid existing project and zone', () => {
    expect(GcpDeploymentSchema.safeParse(gcp).success).toBe(true);
  });

  it('rejects a zone outside the selected region and unsupported sizes', () => {
    expect(GcpDeploymentSchema.safeParse({ ...gcp, zone: 'us-central1-a' }).success).toBe(false);
    expect(GcpDeploymentSchema.safeParse({ ...gcp, machine_type: 'n2-highmem-128' }).success).toBe(false);
  });

  it('requires explicit cloud inputs for dedicated deployments', () => {
    expect(FirmDeploymentSchema.safeParse({ mode: 'gcp', gcp }).success).toBe(true);
    expect(FirmDeploymentSchema.safeParse({ mode: 'gcp' }).success).toBe(false);
    expect(FirmDeploymentSchema.safeParse({ mode: 'shared' }).success).toBe(true);
  });
});
