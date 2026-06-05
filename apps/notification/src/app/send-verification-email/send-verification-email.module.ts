import { Module } from '@nestjs/common';

import { SendVerificationEmailController } from './controllers/send-verification-email.controller';
import { SendVerificationEmailUseCase } from './use-cases/send-verification-email.use-case';

@Module({
  controllers: [SendVerificationEmailController],
  providers: [SendVerificationEmailUseCase],
})
export class SendVerificationEmailModule {}
