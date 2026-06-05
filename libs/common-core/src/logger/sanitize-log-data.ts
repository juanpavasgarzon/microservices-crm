import type { IncomingMessage, OutgoingHttpHeaders, ServerResponse } from 'http';

export const LOG_REDACTED = '[REDACTED]';

const SENSITIVE_HEADER_NAMES = new Set([
  'authorization',
  'cookie',
  'set-cookie',
  'x-api-key',
  'x-auth-token',
  'proxy-authorization',
]);

const SENSITIVE_KEYS = new Set([
  'token',
  'access_token',
  'accesstoken',
  'refresh_token',
  'refreshtoken',
  'id_token',
  'idtoken',
  'password',
  'secret',
  'api_key',
  'apikey',
  'client_secret',
  'clientsecret',
  'private_key',
  'privatekey',
  'signing_key',
  'signingkey',
  'verification_token',
  'verificationtoken',
  'otp',
  'oauth_token',
  'oauth_access_token',
  'oauth_refresh_token',
  'bearer',
]);

const MAX_SANITIZE_DEPTH = 12;

export function isSensitiveLogKey(key: string): boolean {
  const lower = key.toLowerCase();
  if (SENSITIVE_KEYS.has(lower)) {
    return true;
  }

  if (lower.endsWith('token') || lower.endsWith('secret') || lower.endsWith('password')) {
    return true;
  }

  if (lower.includes('api_key') || lower.includes('apikey')) {
    return true;
  }

  return false;
}

export function sanitizeLogHeaders(
  headers: OutgoingHttpHeaders | IncomingMessage['headers'],
): Record<string, string | number | string[] | undefined> {
  const sanitized: Record<string, string | number | string[] | undefined> = {};

  for (const [key, value] of Object.entries(headers)) {
    if (value === undefined) {
      continue;
    }

    if (SENSITIVE_HEADER_NAMES.has(key.toLowerCase())) {
      sanitized[key] = LOG_REDACTED;
    } else {
      sanitized[key] = value;
    }
  }

  return sanitized;
}

export function sanitizeForLog(value: unknown, depth = 0, seen = new WeakSet<object>()): unknown {
  if (value === null || value === undefined) {
    return value;
  }

  if (typeof value !== 'object') {
    return value;
  }

  if (depth >= MAX_SANITIZE_DEPTH) {
    return '[TRUNCATED]';
  }

  if (seen.has(value)) {
    return '[Circular]';
  }

  seen.add(value);

  if (Array.isArray(value)) {
    return value.map((item) => sanitizeForLog(item, depth + 1, seen));
  }

  if (value instanceof Error) {
    return {
      name: value.name,
      message: value.message,
      stack: value.stack,
    };
  }

  const sanitized: Record<string, unknown> = {};

  for (const [key, nestedValue] of Object.entries(value as Record<string, unknown>)) {
    if (isSensitiveLogKey(key)) {
      sanitized[key] = LOG_REDACTED;
    } else {
      sanitized[key] = sanitizeForLog(nestedValue, depth + 1, seen);
    }
  }

  return sanitized;
}

export function serializeRequest(
  req: IncomingMessage & { id?: number; query?: unknown; params?: unknown },
): Record<string, unknown> {
  return {
    id: req.id,
    method: req.method,
    url: req.url,
    query: sanitizeForLog(req.query),
    params: sanitizeForLog(req.params),
    headers: sanitizeLogHeaders(req.headers),
    remoteAddress: (req as { remoteAddress?: string }).remoteAddress,
    remotePort: (req as { remotePort?: number }).remotePort,
  };
}

export function serializeResponse(res: ServerResponse): Record<string, unknown> {
  const responseWithHeaders = res as ServerResponse & { getHeaders?: () => OutgoingHttpHeaders };
  const headers = responseWithHeaders.getHeaders?.() ?? {};

  return {
    statusCode: res.statusCode,
    headers: sanitizeLogHeaders(headers),
  };
}

export const SENSITIVE_LOG_REDACT_PATHS = [
  'req.headers.authorization',
  'req.headers.cookie',
  'req.headers.set-cookie',
  'req.headers["x-api-key"]',
  'req.headers["x-auth-token"]',
  'req.headers["proxy-authorization"]',
  'res.headers.authorization',
  'res.headers.cookie',
  'res.headers.set-cookie',
  'res.headers["x-api-key"]',
  'headers.authorization',
  'headers.cookie',
  'headers.set-cookie',
  'token',
  'refreshToken',
  'accessToken',
  'refresh_token',
  'access_token',
  'id_token',
  'idToken',
  'password',
  'secret',
  'apiKey',
  'api_key',
  'clientSecret',
  'client_secret',
  'privateKey',
  'private_key',
  'verificationToken',
  'verification_token',
  'oauth_token',
  'oauth_access_token',
  'oauth_refresh_token',
  '*.token',
  '*.refreshToken',
  '*.accessToken',
  '*.refresh_token',
  '*.access_token',
  '*.password',
  '*.secret',
  '*.apiKey',
  '*.api_key',
  '*.clientSecret',
  '*.client_secret',
  '*.verificationToken',
  '*.verification_token',
];
