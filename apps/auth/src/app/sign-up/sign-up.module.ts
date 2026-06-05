import { Module } from '@nestjs/common';

import { SignUpController } from './controllers/sign-up.controller';
import { ResendEmailUseCase } from './use-cases/resend-email.use-case';
import { SignUpUseCase } from './use-cases/sign-up.use-case';
import { VerifyAccountUseCase } from './use-cases/verify-account.use-case';

@Module({
  controllers: [SignUpController],
  providers: [SignUpUseCase, VerifyAccountUseCase, ResendEmailUseCase],
})
export class SignUpModule {}
