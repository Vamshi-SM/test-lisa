import { spawnSync } from 'node:child_process';
import { cp, mkdir, readFile, writeFile } from 'node:fs/promises';
import path from 'node:path';

const recordId = process.argv[2] || '';
const RECORD = /^[a-z0-9]{15}$/;
const NS_HOME = process.env.NS_HOME || '/opt/nyayasetu';
const projectId = process.env.NS_GCP_JOB_JSON || '';

function fail(message) {
  throw new Error(message);
}

function runTerraform(args, cwd) {
  const runtimeEnv = { ...process.env };
  delete runtimeEnv.NS_GCP_JOB_JSON;
  const result = spawnSync('terraform', [`-chdir=${cwd}`, ...args], {
    encoding: 'utf8',
    env: { ...runtimeEnv, TF_IN_AUTOMATION: '1', TF_INPUT: '0' },
    maxBuffer: 8 * 1024 * 1024,
  });
  if (result.error) fail(`Terraform could not start: ${result.error.message}`);
  if (result.status !== 0) {
    const detail = `${result.stderr || ''}\n${result.stdout || ''}`.trim().split('\n').slice(-12).join('\n');
    fail(`Terraform ${args[0]} failed${detail ? `: ${detail}` : ''}`);
  }
  return result.stdout.trim();
}

async function metadata(pathname) {
  const response = await fetch(`http://metadata.google.internal/computeMetadata/v1/${pathname}`, {
    headers: { 'Metadata-Flavor': 'Google' },
    signal: AbortSignal.timeout(10_000),
  });
  if (!response.ok) fail(`Could not read the central VM identity from metadata (${response.status})`);
  return response.text();
}

async function accessToken() {
  const response = await fetch('http://metadata.google.internal/computeMetadata/v1/instance/service-accounts/default/token', {
    headers: { 'Metadata-Flavor': 'Google' },
    signal: AbortSignal.timeout(10_000),
  });
  if (!response.ok) fail(`Could not obtain an access token from the central VM (${response.status})`);
  const data = await response.json();
  if (typeof data.access_token !== 'string' || !data.access_token) fail('Central VM metadata returned no access token');
  return data.access_token;
}

async function secretRequest(project, secret, action, options = {}) {
  const response = await fetch(`https://secretmanager.googleapis.com/v1/projects/${project}/secrets/${secret}:${action}`, {
    ...options,
    headers: {
      Authorization: `Bearer ${await accessToken()}`,
      ...(options.body ? { 'Content-Type': 'application/json' } : {}),
      ...(options.headers || {}),
    },
    signal: AbortSignal.timeout(20_000),
  });
  const text = await response.text();
  let data;
  try { data = text ? JSON.parse(text) : {}; } catch { data = {}; }
  if (!response.ok) {
    const error = new Error(`Secret Manager ${action} failed for ${secret} (${response.status}): ${data.error?.message || response.statusText}`);
    error.status = response.status;
    throw error;
  }
  return data;
}

async function computeRequest(project, pathname, options = {}) {
  const response = await fetch(`https://compute.googleapis.com/compute/v1/projects/${project}/${pathname}`, {
    ...options,
    headers: { Authorization: `Bearer ${await accessToken()}`, ...(options.headers || {}) },
    signal: AbortSignal.timeout(20_000),
  });
  const text = await response.text();
  let data;
  try { data = text ? JSON.parse(text) : {}; } catch { data = {}; }
  if (!response.ok) fail(`Compute Engine request failed (${response.status}): ${data.error?.message || response.statusText}`);
  return data;
}

async function addSecretVersion(project, secret, data) {
  const payload = data.toString('base64');
  try {
    await secretRequest(project, secret, 'addVersion', {
      method: 'POST',
      body: JSON.stringify({ payload: { data: payload } }),
    });
  } finally {
    data.fill(0);
  }
}

async function latestResultVersion(project, secret) {
  try {
    const data = await secretRequest(project, `${secret}/versions/latest`, 'access');
    const match = data.name?.match(/\/versions\/(\d+)$/);
    if (!match) fail('Deployment result secret returned an invalid version name');
    return Number(match[1]);
  } catch (error) {
    if (error.status === 404) return 0;
    throw error;
  }
}

async function restartFirmVm(project, zone, instanceName) {
  const path = `zones/${zone}/instances/${instanceName}`;
  const instance = await computeRequest(project, path);
  const action = instance.status === 'RUNNING' ? 'reset' : 'start';
  const operation = await computeRequest(project, `${path}/${action}`, { method: 'POST' });
  if (!operation.name) fail(`Compute Engine did not return an operation for ${action}`);
  const operationPath = `zones/${zone}/operations/${operation.name}`;
  const until = Date.now() + 10 * 60_000;
  while (Date.now() < until) {
    const current = await computeRequest(project, operationPath);
    if (current.status === 'DONE') {
      if (current.error?.errors?.length) fail(`Could not ${action} the firm VM: ${current.error.errors[0].message}`);
      return;
    }
    await new Promise((resolve) => setTimeout(resolve, 5_000));
  }
  fail(`Timed out waiting for the firm VM to ${action}`);
}

async function waitForResult(project, secret, afterVersion = 0, timeoutMs = 90 * 60_000) {
  const until = Date.now() + timeoutMs;
  let lastPending = '';
  while (Date.now() < until) {
    try {
      const version = await secretRequest(project, `${secret}/versions/latest`, 'access');
      const currentVersion = Number(version.name?.match(/\/versions\/(\d+)$/)?.[1] || 0);
      if (currentVersion <= afterVersion) {
        await new Promise((resolve) => setTimeout(resolve, 15_000));
        continue;
      }
      if (typeof version.payload?.data !== 'string') fail('Deployment result secret has no payload');
      return Buffer.from(version.payload.data, 'base64').toString('utf8');
    } catch (error) {
      if (error.status !== 404) throw error;
      lastPending = error.message;
      await new Promise((resolve) => setTimeout(resolve, 15_000));
    }
  }
  fail(`Timed out waiting for the firm VM to finish startup${lastPending ? ` (${lastPending})` : ''}`);
}

async function main() {
  if (!RECORD.test(recordId)) fail('Invalid console deployment record ID');
  let deployment;
  try { deployment = JSON.parse(projectId); } catch { fail('The signed GCP deployment payload is missing or invalid'); }
  if (!deployment || deployment.record_id !== recordId) fail('Deployment payload does not match the console record');

  const expectedIdentity = process.env.NS_GCP_DEPLOYER_SERVICE_ACCOUNT || '';
  const actualIdentity = (await metadata('instance/service-accounts/default/email')).trim();
  if (!expectedIdentity || actualIdentity.toLowerCase() !== expectedIdentity.toLowerCase()) {
    fail('The configured GCP deployment identity does not match the provisioner VM service account');
  }

  const stateBucket = process.env.NS_GCP_TERRAFORM_STATE_BUCKET || '';
  if (!/^[a-z0-9][a-z0-9.-]{1,61}[a-z0-9]$/.test(stateBucket)) {
    fail('NS_GCP_TERRAFORM_STATE_BUCKET must name an existing private GCS bucket');
  }

  const baseEnvPath = path.join(NS_HOME, 'base.env');
  const gcpKeyPath = path.join(NS_HOME, 'secrets', 'gcp.json');
  const baseEnv = await readFile(baseEnvPath);
  const gcpKey = await readFile(gcpKeyPath);
  let gcpServiceAccount;
  try { gcpServiceAccount = JSON.parse(gcpKey.toString('utf8')); } catch { fail('The central runtime GCP key is not valid JSON'); }
  if (typeof gcpServiceAccount.client_email !== 'string' || !gcpServiceAccount.client_email) fail('The central runtime GCP key has no client_email');

  const moduleDir = path.join(NS_HOME, 'src', 'deploy', 'nyayasetu', 'terraform-gcp');
  const workDir = path.join(NS_HOME, 'gcp-deployments', recordId);
  await mkdir(workDir, { recursive: true, mode: 0o700 });
  await cp(moduleDir, workDir, { recursive: true, force: true });

  const secretPrefix = `ns-${deployment.firm_slug}-${recordId}`;
  const variables = {
    project_id: deployment.project_id,
    region: deployment.region,
    zone: deployment.zone,
    firm_slug: deployment.firm_slug,
    firm_name: deployment.firm_name,
    admin_name: deployment.admin_name,
    admin_email: deployment.admin_email,
    license: deployment.license,
    machine_type: deployment.machine_type,
    boot_disk_gb: deployment.boot_disk_gb,
    deployment_id: recordId,
    deployer_service_account: expectedIdentity,
    base_env_secret: `${secretPrefix}-base-env`,
    gcp_key_secret: `${secretPrefix}-gcp-key`,
    result_secret: `${secretPrefix}-result`,
    git_repo: process.env.NS_GCP_GIT_REPO || 'https://github.com/Vamshi-SM/test-lisa.git',
    git_ref: process.env.NS_GCP_GIT_REF || 'v5-india-001',
    letsencrypt_email: deployment.letsencrypt_email,
  };
  await writeFile(path.join(workDir, 'terraform.tfvars.json'), `${JSON.stringify(variables, null, 2)}\n`, { mode: 0o600 });

  runTerraform([
    'init',
    '-input=false',
    `-backend-config=bucket=${stateBucket}`,
    `-backend-config=prefix=nyayasetu/firm-deployments/${deployment.project_id}/${recordId}`,
  ], workDir);
  runTerraform(['apply', '-input=false', '-auto-approve'], workDir);
  const outputs = JSON.parse(runTerraform(['output', '-json'], workDir));
  const instanceName = outputs.instance_name?.value;
  const externalIp = outputs.external_ip?.value;
  const firmUrl = outputs.firm_url?.value;
  if (typeof instanceName !== 'string' || typeof externalIp !== 'string' || typeof firmUrl !== 'string') fail('Terraform did not return the VM address');

  await addSecretVersion(deployment.project_id, variables.base_env_secret, baseEnv);
  await addSecretVersion(deployment.project_id, variables.gcp_key_secret, gcpKey);

  const previousResultVersion = deployment.retry
    ? await latestResultVersion(deployment.project_id, variables.result_secret)
    : 0;
  if (deployment.retry) await restartFirmVm(deployment.project_id, deployment.zone, instanceName);
  const resultText = await waitForResult(deployment.project_id, variables.result_secret, previousResultVersion);
  let result;
  try { result = JSON.parse(resultText); } catch { fail('The firm VM returned an invalid startup result'); }
  if (!result?.ok) fail(result?.error || 'Firm VM startup failed');
  if (result.external_ip !== externalIp || result.url !== firmUrl || typeof result.console_key !== 'string' || !result.console_key) {
    fail('Firm VM startup result did not match the Terraform deployment');
  }

  process.stdout.write(`${JSON.stringify({
    ok: true,
    instance_name: instanceName,
    external_ip: externalIp,
    firm_url: firmUrl,
    version: result.version,
    console_key: result.console_key,
    invite: result.invite || null,
  })}\n`);
}

main().catch((error) => {
  process.stderr.write(`[gcp-provision] ${error?.message || error}\n`);
  process.exitCode = 1;
});
