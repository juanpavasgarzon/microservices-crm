import { Inject, Injectable } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { PassportStrategy } from '@nestjs/passport';
import { InjectRepository } from '@nestjs/typeorm';
import { ExtractJwt, Strategy } from 'passport-jwt';
import { Repository } from 'typeorm';

import { JwtTokenType, UserRole, UserStatus } from '@libs/common-enum';

import authConfig, { AuthConfig } from '../../../config/auth.config';
import { User } from '../../../database/entities/user.entity';
import { InvalidCredentialsException } from '../../../exceptions/invalid-credentials.exception';

export interface AuthenticatedPrincipal {
  userId: string;
  customerId: string;
  email: string;
  firstName: string;
  lastName: string;
  role: UserRole;
  expiresAt?: number;
}

interface JwtAccessPayload {
  sub: string;
  typ?: string;
  exp?: number;
}

@Injectable()
export class JwtDefaultStrategy extends PassportStrategy(Strategy, 'jwt-default') {
  constructor(
    private readonly jwtService: JwtService,
    @Inject(authConfig.KEY)
    private readonly config: AuthConfig,
    @InjectRepository(User)
    private readonly userRepository: Repository<User>,
  ) {
    super({
      jwtFromRequest: ExtractJwt.fromAuthHeaderAsBearerToken(),
      secretOrKey: config.jwtSecret,
    });
  }

  async validateCredentials(token: string): Promise<AuthenticatedPrincipal> {
    let payload: JwtAccessPayload;
    try {
      payload = this.jwtService.verify<JwtAccessPayload>(token, {
        secret: this.config.jwtSecret,
      });
    } catch {
      throw new InvalidCredentialsException();
    }

    if (payload.typ === JwtTokenType.REFRESH) {
      throw new InvalidCredentialsException();
    }

    return this.validate(payload);
  }

  async validate(payload: JwtAccessPayload): Promise<AuthenticatedPrincipal> {
    const user = await this.userRepository.findOne({
      where: { id: payload.sub, status: UserStatus.OK },
    });
    if (!user) {
      throw new InvalidCredentialsException();
    }

    return {
      userId: user.id,
      customerId: user.customerId,
      email: user.email,
      firstName: user.firstName,
      lastName: user.lastName,
      role: user.role,
      expiresAt: payload.exp,
    };
  }
}
