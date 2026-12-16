import { z } from 'zod';

export const GcpDeploymentSchema = z.object({
  project_id: z.string().trim().regex(/^[a-z][a-z0-9-]{4,28}[a-z0-9]$/, 'Enter a valid existing GCP project ID'),
  region: z.string().trim().regex(/^[a-z]+(?:-[a-z]+)*\d+$/, 'Enter a valid GCP region'),
  zone: z.string().trim().regex(/^[a-z]+(?:-[a-z]+)*\d-[a-z]$/, 'Enter a valid GCP zone'),
  machine_type: z.enum(['e2-standard-4', 'e2-standard-8', 'e2-standard-16']),
  boot_disk_gb: z.number().int().min(100).max(500),
  letsencrypt_email: z.string().trim().email().max(300),
}).refine((deployment) => deployment.zone.startsWith(`${deployment.region}-`), {
  message: 'The zone must be in the selected region',
  path: ['zone'],
});

export const FirmDeploymentSchema = z.discriminatedUnion('mode', [
  z.object({ mode: z.literal('shared') }),
  z.object({ mode: z.literal('gcp'), gcp: GcpDeploymentSchema }),
]);

export type GcpDeployment = z.infer<typeof GcpDeploymentSchema>;
export type FirmDeployment = z.infer<typeof FirmDeploymentSchema>;

export interface GcpProvisionPayload {
  record_id: string;
  project_id: string;
  region: string;
  zone: string;
  firm_slug: string;
  firm_name: string;
  admin_name: string;
  admin_email: string;
  license: {
    seats: number;
    expires_on: string;
    budget_inr: number;
    inr_per_usd: number;
    features: { voice: boolean; causelists: boolean };
  };
  machine_type: string;
  boot_disk_gb: number;
  letsencrypt_email: string;
  retry: boolean;
}
