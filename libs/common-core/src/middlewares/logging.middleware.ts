import { Injectable, Logger, NestMiddleware } from '@nestjs/common';
import type { NextFunction, Request, Response } from 'express';

@Injectable()
export class LoggingMiddleware implements NestMiddleware {
  private readonly logger = new Logger(LoggingMiddleware.name);

  use(req: Request, res: Response, next: NextFunction): void {
    const { method, originalUrl } = req;
    const startedAt = Date.now();

    this.logger.log(`→ ${method} ${originalUrl}`);

    res.on('finish', () => {
      const duration = Date.now() - startedAt;
      this.logger.log(`← ${method} ${originalUrl} ${res.statusCode} (${duration}ms)`);
    });

    next();
  }
}
