import { execFile } from 'node:child_process';
import { promisify } from 'node:util';

const execFileAsync = promisify(execFile);
let cachedToken;
let tokenExpiresAt = 0;

export async function applicationDefaultToken() {
  if (cachedToken && Date.now() < tokenExpiresAt - 60_000) return cachedToken;
  try {
    const response = await fetch('http://metadata.google.internal/computeMetadata/v1/instance/service-accounts/default/token', {
      headers: { 'Metadata-Flavor': 'Google' },
      signal: AbortSignal.timeout(2_000),
    });
    if (response.ok) {
      const data = await response.json();
      if (typeof data.access_token === 'string') {
        cachedToken = data.access_token;
        tokenExpiresAt = Date.now() + Number(data.expires_in || 3600) * 1000;
        return cachedToken;
      }
    }
  } catch {
    // Local development may use gcloud's ADC helper instead.
  }
  try {
    const { stdout } = await execFileAsync('gcloud', ['auth', 'application-default', 'print-access-token'], {
      timeout: 5_000,
      maxBuffer: 8_192,
      windowsHide: true,
    });
    const token = stdout.trim();
    if (token) {
      cachedToken = token;
      tokenExpiresAt = Date.now() + 50 * 60_000;
      return cachedToken;
    }
  } catch {
    throw new Error('application_default_credentials_unavailable');
  }
  throw new Error('application_default_credentials_unavailable');
}
