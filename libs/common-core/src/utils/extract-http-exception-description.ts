import { HttpException } from '@nestjs/common';

export function extractHttpExceptionDescription(exception: HttpException): string {
  const response = exception.getResponse();

  if (typeof response === 'string') {
    return response;
  }

  if (typeof response === 'object' && response !== null) {
    const record = response as Record<string, unknown>;

    if (Array.isArray(record.message)) {
      return record.message.map(String).join('; ');
    }

    if (typeof record.message === 'string') {
      return record.message;
    }
  }

  return exception.message;
}
