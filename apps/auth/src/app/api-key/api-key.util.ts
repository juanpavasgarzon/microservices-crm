import { createHash, randomBytes } from 'crypto';

const API_KEY_PREFIX = 'mk_live_';
const API_KEY_SECRET_LENGTH = 24;

export function generateApiKeySecret(): string {
  const secretPart = randomBytes(18).toString('base64url').slice(0, API_KEY_SECRET_LENGTH);
  return `${API_KEY_PREFIX}${secretPart}`;
}

export function hashApiKey(rawKey: string): string {
  return createHash('sha256').update(rawKey).digest('hex');
}

export function isApiKeyFormat(rawKey: string): boolean {
  return rawKey.startsWith(API_KEY_PREFIX) && rawKey.length > API_KEY_PREFIX.length;
}

export function extractApiKeyPrefix(rawKey: string): string {
  return rawKey.slice(0, API_KEY_PREFIX.length + 8);
}
