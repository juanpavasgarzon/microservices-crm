import { Module } from '@nestjs/common';
import { JwtModule } from '@nestjs/jwt';
import { PassportModule } from '@nestjs/passport';
import { TypeOrmModule } from '@nestjs/typeorm';

import authConfig, { AuthConfig } from '../../config/auth.config';
import { ApiKey } from '../../database/entities/api-key.entity';
import { User } from '../../database/entities/user.entity';
import { AuthenticateController } from './controllers/authenticate.controller';
import { AuthenticationService } from './services/authentication.service';
import { ApiKeyStrategy } from './strategies/api-key.strategy';
import { JwtDefaultStrategy } from './strategies/jwt-default.strategy';
import { AuthenticateUseCase } from './use-cases/authenticate.use-case';

@Module({
  imports: [
    PassportModule.register({ defaultStrategy: 'jwt-default' }),
    TypeOrmModule.forFeature([ApiKey, User]),
    JwtModule.registerAsync({
      inject: [authConfig.KEY],
      useFactory: (config: AuthConfig) => ({
        secret: config.jwtSecret,
      }),
    }),
  ],
  controllers: [AuthenticateController],
  providers: [AuthenticateUseCase, AuthenticationService, JwtDefaultStrategy, ApiKeyStrategy],
  exports: [JwtModule],
})
export class AuthenticateModule {}
