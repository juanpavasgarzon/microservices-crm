import { Body, Controller, Get, HttpCode, HttpStatus, Post } from '@nestjs/common';
import { ApiBearerAuth, ApiBody, ApiResponse, ApiTags } from '@nestjs/swagger';

import { LoginDto } from '@libs/common-dto';
import { GetUserResponse, LoginResponse } from '@libs/common-response';

import { Public } from '../../../decorators/public.decorator';
import { AuthProxy } from '../auth.proxy';

@ApiTags('Auth')
@Controller('auth')
export class AuthController {
  constructor(private readonly authProxy: AuthProxy) {}

  @Public()
  @Post('login')
  @HttpCode(HttpStatus.OK)
  @ApiBody({ type: LoginDto, description: 'Email and password' })
  @ApiResponse({ status: HttpStatus.OK, type: LoginResponse, description: 'JWT access and refresh tokens' })
  @ApiResponse({ status: HttpStatus.UNAUTHORIZED, description: 'Invalid credentials' })
  login(@Body() dto: LoginDto): Promise<LoginResponse> {
    return this.authProxy.request<LoginDto, LoginResponse>('auth.login', dto);
  }

  @ApiBearerAuth()
  @Get('me')
  @HttpCode(HttpStatus.OK)
  @ApiResponse({ status: HttpStatus.OK, type: GetUserResponse, description: 'Authenticated user profile with permissions' })
  @ApiResponse({ status: HttpStatus.UNAUTHORIZED, description: 'Missing or invalid token' })
  getUser(): Promise<GetUserResponse> {
    return this.authProxy.request<void, GetUserResponse>('auth.get-user');
  }
}
