import { Module } from '@nestjs/common';

import { SendWelcomeEmailController } from './controllers/send-welcome-email.controller';
import { SendWelcomeEmailUseCase } from './use-cases/send-welcome-email.use-case';

@Module({
  controllers: [SendWelcomeEmailController],
  providers: [SendWelcomeEmailUseCase],
})
export class SendWelcomeEmailModule {}
