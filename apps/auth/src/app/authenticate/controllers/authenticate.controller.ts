import { Controller } from '@nestjs/common';
import { MessagePattern, Payload } from '@nestjs/microservices';

import { AuthenticateDto } from '@libs/common-dto';
import { AuthenticateResponse } from '@libs/common-response';

import { AuthenticateUseCase } from '../use-cases/authenticate.use-case';

@Controller()
export class AuthenticateController {
  constructor(private readonly authenticateUseCase: AuthenticateUseCase) {}

  @MessagePattern({ cmd: 'auth.authenticate' })
  authenticate(@Payload() dto: AuthenticateDto): Promise<AuthenticateResponse> {
    return this.authenticateUseCase.execute(dto);
  }
}
