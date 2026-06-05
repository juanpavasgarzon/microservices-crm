import { Module } from '@nestjs/common';

import { TokenCacheModule } from '../../context/token-cache.module';
import { AuthProxy } from './auth.proxy';
import { ApiKeyController } from './controllers/api-key.controller';
import { AuthController } from './controllers/auth.controller';
import { BotsController } from './controllers/bots.controller';
import { CustomerController } from './controllers/customer.controller';
import { InvitationController } from './controllers/invitation.controller';
import { SignUpController } from './controllers/sign-up.controller';
import { UsersController } from './controllers/users.controller';

@Module({
  imports: [TokenCacheModule],
  controllers: [
    SignUpController,
    AuthController,
    CustomerController,
    InvitationController,
    ApiKeyController,
    UsersController,
    BotsController,
  ],
  providers: [AuthProxy],
  exports: [AuthProxy],
})
export class AuthModule {}
