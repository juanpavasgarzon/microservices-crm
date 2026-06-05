import { Controller } from '@nestjs/common';
import { MessagePattern, Payload } from '@nestjs/microservices';

import { ResendEmailDto, SignUpDto, VerificationDto } from '@libs/common-dto';
import { DefaultResponse, SignUpResponse } from '@libs/common-response';

import { ResendEmailUseCase } from '../use-cases/resend-email.use-case';
import { SignUpUseCase } from '../use-cases/sign-up.use-case';
import { VerifyAccountUseCase } from '../use-cases/verify-account.use-case';

@Controller()
export class SignUpController {
  constructor(
    private readonly signUpUseCase: SignUpUseCase,
    private readonly verifyAccountUseCase: VerifyAccountUseCase,
    private readonly resendEmailUseCase: ResendEmailUseCase,
  ) {}

  @MessagePattern({ cmd: 'auth.sign-up' })
  signUp(@Payload() dto: SignUpDto): Promise<SignUpResponse> {
    return this.signUpUseCase.execute(dto);
  }

  @MessagePattern({ cmd: 'auth.verify-account' })
  verifyAccount(@Payload() dto: VerificationDto): Promise<DefaultResponse> {
    return this.verifyAccountUseCase.execute(dto);
  }

  @MessagePattern({ cmd: 'auth.resend-email' })
  resendEmail(@Payload() dto: ResendEmailDto): Promise<DefaultResponse> {
    return this.resendEmailUseCase.execute(dto);
  }
}
