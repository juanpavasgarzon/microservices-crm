import { Body, Controller, Delete, HttpCode, HttpStatus, Param, Post } from '@nestjs/common';
import { ApiBearerAuth, ApiBody, ApiParam, ApiResponse, ApiTags } from '@nestjs/swagger';

import { AcceptInvitationDto, DeleteInvitationDto, InviteUserDto, ResendInvitationDto } from '@libs/common-dto';
import { AuthPermission } from '@libs/common-enum';
import { DefaultResponse, InviteUserResponse } from '@libs/common-response';

import { Permissions } from '../../../decorators/permissions.decorator';
import { Public } from '../../../decorators/public.decorator';
import { AuthProxy } from '../auth.proxy';

@ApiTags('Auth')
@Controller('invitation')
export class InvitationController {
  constructor(private readonly authProxy: AuthProxy) {}

  @ApiBearerAuth()
  @Post()
  @Permissions(AuthPermission.USERS_INVITE)
  @HttpCode(HttpStatus.CREATED)
  @ApiBody({ type: InviteUserDto, description: 'User invitation data with assigned role' })
  @ApiResponse({ status: HttpStatus.CREATED, type: InviteUserResponse, description: 'Invitation created and email sent' })
  @ApiResponse({ status: HttpStatus.CONFLICT, description: 'Email already registered' })
  @ApiResponse({ status: HttpStatus.PAYMENT_REQUIRED, description: 'Tier user limit reached' })
  @ApiResponse({ status: HttpStatus.FORBIDDEN, description: 'Invalid role assignment' })
  inviteUser(@Body() dto: InviteUserDto): Promise<InviteUserResponse> {
    return this.authProxy.request<InviteUserDto, InviteUserResponse>('auth.invite-user', dto);
  }

  @Public()
  @Post('accept')
  @HttpCode(HttpStatus.OK)
  @ApiBody({ type: AcceptInvitationDto, description: '6-digit token and password' })
  @ApiResponse({ status: HttpStatus.OK, type: DefaultResponse, description: 'Invitation accepted, welcome email sent' })
  @ApiResponse({ status: HttpStatus.NOT_FOUND, description: 'Token or invitation not found' })
  @ApiResponse({ status: HttpStatus.UNAUTHORIZED, description: 'Token or invitation expired' })
  acceptInvitation(@Body() dto: AcceptInvitationDto): Promise<DefaultResponse> {
    return this.authProxy.request<AcceptInvitationDto, DefaultResponse>('auth.accept-invitation', dto);
  }

  @ApiBearerAuth()
  @Post('resend-email-verification')
  @Permissions(AuthPermission.USERS_INVITE)
  @HttpCode(HttpStatus.OK)
  @ApiBody({ type: ResendInvitationDto, description: 'Email to resend invitation to' })
  @ApiResponse({ status: HttpStatus.OK, type: DefaultResponse, description: 'Invitation email sent' })
  @ApiResponse({ status: HttpStatus.NOT_FOUND, description: 'User or invitation not found' })
  @ApiResponse({ status: HttpStatus.CONFLICT, description: 'Account already verified' })
  @ApiResponse({ status: HttpStatus.UNAUTHORIZED, description: 'Missing or invalid token' })
  resendInvitation(@Body() dto: ResendInvitationDto): Promise<DefaultResponse> {
    return this.authProxy.request<ResendInvitationDto, DefaultResponse>('auth.resend-invitation', dto);
  }

  @ApiBearerAuth()
  @Delete(':id')
  @Permissions(AuthPermission.USERS_INVITE)
  @HttpCode(HttpStatus.OK)
  @ApiParam({ name: 'id', description: 'Invitation UUID' })
  @ApiResponse({ status: HttpStatus.OK, type: DefaultResponse, description: 'Pending invitation deleted' })
  @ApiResponse({ status: HttpStatus.NOT_FOUND, description: 'Invitation not found' })
  deleteInvitation(@Param('id') id: string): Promise<DefaultResponse> {
    const dto: DeleteInvitationDto = { id };
    return this.authProxy.request<DeleteInvitationDto, DefaultResponse>('auth.delete-invitation', dto);
  }
}
