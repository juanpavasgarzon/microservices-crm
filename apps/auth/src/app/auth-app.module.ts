import { Module } from '@nestjs/common';

import { ApiKeyModule } from './api-key/api-key.module';
import { AuthenticateModule } from './authenticate/authenticate.module';
import { AuthModule } from './auth/auth.module';
import { BotsModule } from './bots/bots.module';
import { CustomerModule } from './customer/customer.module';
import { InvitationModule } from './invitation/invitation.module';
import { SignUpModule } from './sign-up/sign-up.module';
import { UsersModule } from './users/users.module';

@Module({
  imports: [SignUpModule, AuthenticateModule, AuthModule, CustomerModule, InvitationModule, ApiKeyModule, UsersModule, BotsModule],
})
export class AuthAppModule {}
