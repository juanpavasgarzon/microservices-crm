import { Injectable, NestMiddleware } from '@nestjs/common';
import type { NextFunction, Response } from 'express';

import type { HttpContextRequest } from '@libs/common-core';
import { AuthenticateDto } from '@libs/common-dto';
import { AuthScheme } from '@libs/common-enum';
import { AuthenticateResponse } from '@libs/common-response';

import { AuthProxy } from '../app/auth/auth.proxy';
import { TokenCacheService } from './token-cache.service';

@Injectable()
export class AuthenticationMiddleware implements NestMiddleware {
  constructor(
    private readonly authProxy: AuthProxy,
    private readonly tokenCacheService: TokenCacheService,
  ) {}

  async use(req: HttpContextRequest, _res: Response, next: NextFunction): Promise<void> {
    const bearerCredentials = this.extractBearerCredentials(req);
    if (bearerCredentials) {
      const payload = await this.resolvePayload(AuthScheme.BEARER, bearerCredentials);
      if (payload) {
        this.attachIdentity(req, payload, AuthScheme.BEARER);
      }

      next();
      return;
    }

    const apiKeyCredentials = this.extractApiKeyCredentials(req);
    if (apiKeyCredentials) {
      const payload = await this.resolvePayload(AuthScheme.API_KEY, apiKeyCredentials);
      if (payload) {
        this.attachIdentity(req, payload, AuthScheme.API_KEY);
      }
    }

    next();
  }

  private attachIdentity(req: HttpContextRequest, payload: AuthenticateResponse, scheme: AuthScheme): void {
    const customerPayload = { id: payload.customerId };
    const userPayload = {
      id: payload.userId,
      email: payload.email,
      firstName: payload.firstName,
      lastName: payload.lastName,
      role: payload.role,
    };

    req.customerPayload = customerPayload;
    req.userPayload = userPayload;
    req.authScheme = scheme;
    req.apiKeyId = payload.apiKeyId;
  }

  private extractBearerCredentials(req: HttpContextRequest): string | null {
    const authorization = req.headers.authorization;
    if (!authorization || !authorization.startsWith('Bearer ')) {
      return null;
    }

    const token = authorization.slice(7).trim();
    return token.length > 0 ? token : null;
  }

  private extractApiKeyCredentials(req: HttpContextRequest): string | null {
    const headerValue = req.headers['x-api-key'];
    if (typeof headerValue !== 'string') {
      return null;
    }

    const apiKey = headerValue.trim();
    return apiKey.length > 0 ? apiKey : null;
  }

  private async resolvePayload(scheme: AuthScheme, credentials: string): Promise<AuthenticateResponse | null> {
    const cached = await this.tokenCacheService.get(scheme, credentials);
    if (cached) {
      if (cached.apiKeyId && (await this.tokenCacheService.isApiKeyRevoked(cached.apiKeyId))) {
        return null;
      }

      return cached;
    }

    const dto: AuthenticateDto = { scheme, credentials };

    try {
      const payload = await this.authProxy.request<AuthenticateDto, AuthenticateResponse>('auth.authenticate', dto);
      await this.tokenCacheService.set(scheme, credentials, payload);
      return payload;
    } catch {
      return null;
    }
  }
}
