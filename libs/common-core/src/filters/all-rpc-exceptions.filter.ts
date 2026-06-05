import { ArgumentsHost, Catch, HttpException, HttpStatus } from '@nestjs/common';
import { BaseRpcExceptionFilter, RpcException } from '@nestjs/microservices';
import { Observable, throwError } from 'rxjs';

import { ServiceException, ValidationFailedException } from '../exceptions';
import { extractHttpExceptionDescription } from '../utils/extract-http-exception-description';

@Catch()
export class AllRpcExceptionsFilter extends BaseRpcExceptionFilter {
  override catch(exception: unknown, _host: ArgumentsHost): Observable<never> {
    if (exception instanceof ServiceException) {
      return throwError(() =>
        new RpcException({
          code: exception.code,
          title: exception.title,
          subdomain: exception.subdomain,
          description: exception.description,
          httpCode: exception.httpCode,
          type: exception.type,
        }).getError(),
      );
    }

    if (exception instanceof HttpException) {
      const status = exception.getStatus();
      const description = extractHttpExceptionDescription(exception);

      if (status === HttpStatus.BAD_REQUEST) {
        const validationException = new ValidationFailedException(description);
        return throwError(() =>
          new RpcException({
            code: validationException.code,
            title: validationException.title,
            subdomain: validationException.subdomain,
            description: validationException.description,
            httpCode: validationException.httpCode,
            type: validationException.type,
          }).getError(),
        );
      }
    }

    if (exception instanceof RpcException) {
      return throwError(() => exception.getError());
    }

    const message = exception instanceof Error ? exception.message : 'Internal server error';
    return throwError(() => new RpcException(message).getError());
  }
}
