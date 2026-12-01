// (server-only) Google Cloud access token from a service account key, without
// a client library: sign a JWT with the key and exchange it (RFC 7523).
// GOOGLE_APPLICATION_CREDENTIALS points at the key file (the voice service
// uses the same one).
import { createSign } from 'node:crypto';
import { readFileSync } from 'node:fs';

interface Key { client_email: string; private_key: string; project_id?: string; token_uri?: string }

let key: Key | null = null;
let cached: { token: string; until: number } | null = null;

export function gcpKey(): Key | null {
  if (key) return key;
  const path = process.env.GOOGLE_APPLICATION_CREDENTIALS;
  if (!path) return null;
  try {
    key = JSON.parse(readFileSync(path, 'utf8')) as Key;
    return key;
  } catch {
    return null;
  }
}

const b64 = (v: string | Buffer) => Buffer.from(v).toString('base64url');

export async function gcpToken(): Promise<string> {
  if (cached && Date.now() < cached.until) return cached.token;
  const k = gcpKey();
  if (!k) throw new Error('No Google Cloud key (GOOGLE_APPLICATION_CREDENTIALS)');
  const now = Math.floor(Date.now() / 1000);
  const aud = k.token_uri || 'https://oauth2.googleapis.com/token';
  const body = `${b64(JSON.stringify({ alg: 'RS256', typ: 'JWT' }))}.${b64(JSON.stringify({ iss: k.client_email, scope: 'https://www.googleapis.com/auth/cloud-platform', aud, iat: now, exp: now + 3600 }))}`;
  const sig = createSign('RSA-SHA256').update(body).sign(k.private_key);
  const res = await fetch(aud, {
    method: 'POST',
    headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
    body: new URLSearchParams({ grant_type: 'urn:ietf:params:oauth:grant-type:jwt-bearer', assertion: `${body}.${b64(sig)}` }),
  });
  const j: any = await res.json().catch(() => ({}));
  if (!res.ok || !j.access_token) throw new Error(`Google sign-in failed (${res.status})`);
  cached = { token: j.access_token, until: Date.now() + (Number(j.expires_in || 3600) - 300) * 1000 };
  return cached.token;
}
