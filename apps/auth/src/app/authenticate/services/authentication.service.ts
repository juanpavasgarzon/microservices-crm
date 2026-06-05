import { Injectable } from '@nestjs/common';

import { AuthenticateDto } from '@libs/common-dto';
import { AuthScheme, AuthStrategy } from '@libs/common-enum';
import { AuthenticateResponse } from '@libs/common-response';

import { UnsupportedAuthSchemeException } from '../../../exceptions/unsupported-auth-scheme.exception';
import { ApiKeyStrategy } from '../strategies/api-key.strategy';
import { JwtDefaultStrategy } from '../strategies/jwt-default.strategy';

@Injectable()
export class AuthenticationService {
  constructor(
    private readonly jwtDefaultStrategy: JwtDefaultStrategy,
    private readonly apiKeyStrategy: ApiKeyStrategy,
  ) {}

  async authenticate(dto: AuthenticateDto): Promise<AuthenticateResponse> {
    if (dto.scheme === AuthScheme.BEARER) {
      const principal = await this.jwtDefaultStrategy.validateCredentials(dto.credentials);

      return {
        userId: principal.userId,
        customerId: principal.customerId,
        email: principal.email,
        firstName: principal.firstName,
        lastName: principal.lastName,
        role: principal.role,
        strategy: AuthStrategy.JWT_DEFAULT,
        expiresAt: principal.expiresAt,
      };
    }

    if (dto.scheme === AuthScheme.API_KEY) {
      const principal = await this.apiKeyStrategy.validateCredentials(dto.credentials);

      return {
        userId: principal.userId,
        customerId: principal.customerId,
        email: principal.email,
        firstName: principal.firstName,
        lastName: principal.lastName,
        role: principal.role,
        strategy: AuthStrategy.API_KEY,
        apiKeyId: principal.apiKeyId,
      };
    }

    throw new UnsupportedAuthSchemeException();
  }
}
