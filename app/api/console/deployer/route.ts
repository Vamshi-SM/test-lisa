import { handle } from '@/lib/os/server';
import { requireConsoleAdmin } from '../_auth';

export const GET = handle(async (req: Request) => {
  await requireConsoleAdmin(req);
  return Response.json({
    service_account: process.env.NS_GCP_DEPLOYER_SERVICE_ACCOUNT || '',
    state_bucket_configured: /^[a-z0-9][a-z0-9.-]{1,61}[a-z0-9]$/.test(process.env.NS_GCP_TERRAFORM_STATE_BUCKET || ''),
  });
});
