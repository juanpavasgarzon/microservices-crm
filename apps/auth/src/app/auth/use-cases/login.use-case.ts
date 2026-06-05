import { Inject, Injectable } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';

import { IUseCase, verifyPassword } from '@libs/common-core';
import { LoginDto } from '@libs/common-dto';
import { JwtTokenType, UserRole, UserStatus } from '@libs/common-enum';
import { LoginResponse } from '@libs/common-response';

import authConfig, { AuthConfig } from '../../../config/auth.config';
import { User } from '../../../database/entities/user.entity';
import { BotLoginForbiddenException } from '../../../exceptions/bot-login-forbidden.exception';
import { InvalidCredentialsException } from '../../../exceptions/invalid-credentials.exception';

const ACCESS_TOKEN_EXPIRY_SECONDS = 3600;
const REFRESH_TOKEN_EXPIRY_SECONDS = 604800;

@Injectable()
export class LoginUseCase implements IUseCase<LoginDto, LoginResponse> {
  constructor(
    @InjectRepository(User)
    private readonly userRepository: Repository<User>,
    private readonly jwtService: JwtService,
    @Inject(authConfig.KEY)
    private readonly config: AuthConfig,
  ) {}

  async execute(dto: LoginDto): Promise<LoginResponse> {
    const user = await this.userRepository.findOne({ where: { email: dto.email } });
    if (!user) {
      throw new InvalidCredentialsException();
    }

    const isPasswordValid = await verifyPassword(dto.password, user.passwordHash);
    if (!isPasswordValid) {
      throw new InvalidCredentialsException();
    }

    if (user.role === UserRole.BOT) {
      throw new BotLoginForbiddenException();
    }

    if (user.status !== UserStatus.OK) {
      throw new InvalidCredentialsException();
    }

    const token = this.jwtService.sign(
      { sub: user.id, typ: JwtTokenType.ACCESS },
      { secret: this.config.jwtSecret, expiresIn: ACCESS_TOKEN_EXPIRY_SECONDS },
    );

    const refreshToken = this.jwtService.sign(
      { sub: user.id, typ: JwtTokenType.REFRESH },
      { secret: this.config.jwtSecret, expiresIn: REFRESH_TOKEN_EXPIRY_SECONDS },
    );

    return {
      token,
      refreshToken,
      expiresIn: ACCESS_TOKEN_EXPIRY_SECONDS,
      refreshTokenExpiresIn: REFRESH_TOKEN_EXPIRY_SECONDS,
    };
  }
}
