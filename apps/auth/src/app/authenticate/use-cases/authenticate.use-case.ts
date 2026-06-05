import { Injectable } from '@nestjs/common';

import { IUseCase } from '@libs/common-core';
import { AuthenticateDto } from '@libs/common-dto';
import { AuthenticateResponse } from '@libs/common-response';

import { AuthenticationService } from '../services/authentication.service';

@Injectable()
export class AuthenticateUseCase implements IUseCase<AuthenticateDto, AuthenticateResponse> {
  constructor(private readonly authenticationService: AuthenticationService) {}

  async execute(dto: AuthenticateDto): Promise<AuthenticateResponse> {
    return this.authenticationService.authenticate(dto);
  }
}
