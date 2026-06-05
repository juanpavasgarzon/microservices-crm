import { Body, Controller, HttpCode, HttpStatus, Post } from '@nestjs/common';
import { ApiBody, ApiResponse, ApiTags } from '@nestjs/swagger';

import { ResendEmailDto, SignUpDto, VerificationDto } from '@libs/common-dto';
import { DefaultResponse, SignUpResponse } from '@libs/common-response';

import { Public } from '../../../decorators/public.decorator';
import { AuthProxy } from '../auth.proxy';

@Public()
@ApiTags('Auth')
@Controller('sign-up')
export class SignUpController {
  constructor(private readonly authProxy: AuthProxy) {}

  @Post()
  @HttpCode(HttpStatus.CREATED)
  @ApiBody({ type: SignUpDto, description: 'Registration data' })
  @ApiResponse({ status: HttpStatus.CREATED, type: SignUpResponse, description: 'Account created, verification email sent' })
  @ApiResponse({ status: HttpStatus.CONFLICT, description: 'Email or domain already registered' })
  signUp(@Body() dto: SignUpDto): Promise<SignUpResponse> {
    return this.authProxy.request<SignUpDto, SignUpResponse>('auth.sign-up', dto);
  }

  @Post('/email-verification')
  @HttpCode(HttpStatus.OK)
  @ApiBody({ type: VerificationDto, description: '6-digit verification token' })
  @ApiResponse({ status: HttpStatus.OK, type: DefaultResponse, description: 'Account verified, tenant provisioned' })
  @ApiResponse({ status: HttpStatus.NOT_FOUND, description: 'Token not found' })
  @ApiResponse({ status: HttpStatus.UNAUTHORIZED, description: 'Token expired' })
  verifyAccount(@Body() dto: VerificationDto): Promise<DefaultResponse> {
    return this.authProxy.request<VerificationDto, DefaultResponse>('auth.verify-account', dto);
  }

  @Post('/resend-email-verification')
  @HttpCode(HttpStatus.OK)
  @ApiBody({ type: ResendEmailDto, description: 'Email to resend verification to' })
  @ApiResponse({ status: HttpStatus.OK, type: DefaultResponse, description: 'Verification email sent' })
  @ApiResponse({ status: HttpStatus.NOT_FOUND, description: 'User not found' })
  @ApiResponse({ status: HttpStatus.CONFLICT, description: 'Account already verified' })
  resendVerification(@Body() dto: ResendEmailDto): Promise<DefaultResponse> {
    return this.authProxy.request<ResendEmailDto, DefaultResponse>('auth.resend-email', dto);
  }
}
