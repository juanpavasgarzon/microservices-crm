import { Module } from '@nestjs/common';

import { SendInvitationEmailModule } from './send-invitation-email/send-invitation-email.module';
import { SendVerificationEmailModule } from './send-verification-email/send-verification-email.module';
import { SendWelcomeEmailModule } from './send-welcome-email/send-welcome-email.module';

@Module({
  imports: [SendVerificationEmailModule, SendWelcomeEmailModule, SendInvitationEmailModule],
})
export class NotificationAppModule {}
