import { ServiceException, ValidationFailedException } from '../exceptions';
import type { ServiceExceptionType } from '../exceptions/service-exception.type';

interface RpcServiceErrorPayload {
  code: string;
  title: string;
  subdomain: string;
  description: string;
  httpCode: number;
  type: ServiceExceptionType;
}

function isRpcServiceErrorPayload(value: unknown): value is RpcServiceErrorPayload {
  if (typeof value !== 'object' || value === null) {
    return false;
  }

  const record = value as Record<string, unknown>;
  return (
    typeof record.code === 'string' &&
    typeof record.title === 'string' &&
    typeof record.subdomain === 'string' &&
    typeof record.description === 'string' &&
    typeof record.httpCode === 'number' &&
    typeof record.type === 'string'
  );
}

function extractRpcPayload(error: unknown): unknown {
  if (typeof error !== 'object' || error === null) {
    return error;
  }

  const record = error as Record<string, unknown>;

  if (isRpcServiceErrorPayload(record)) {
    return record;
  }

  if (isRpcServiceErrorPayload(record.message)) {
    return record.message;
  }

  return error;
}

function mapNamedRpcError(error: Record<string, unknown>): ServiceException | null {
  const name = typeof error.name === 'string' ? error.name : null;
  const message = typeof error.message === 'string' ? error.message : 'Request failed';

  if (name === 'BadRequestException') {
    return new ValidationFailedException(message);
  }

  return null;
}

export function mapRpcErrorToServiceException(error: unknown): ServiceException | null {
  if (error instanceof ServiceException) {
    return error;
  }

  const payload = extractRpcPayload(error);
  if (isRpcServiceErrorPayload(payload)) {
    return new ServiceException({
      code: payload.code,
      title: payload.title,
      subdomain: payload.subdomain,
      description: payload.description,
      httpCode: payload.httpCode,
      type: payload.type,
    });
  }

  if (typeof error === 'object' && error !== null) {
    const namedError = mapNamedRpcError(error as Record<string, unknown>);
    if (namedError) {
      return namedError;
    }
  }

  return null;
}
