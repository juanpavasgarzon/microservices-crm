import { Body, Controller, Get, HttpCode, HttpStatus, Param, Patch } from '@nestjs/common';
import { ApiBearerAuth, ApiBody, ApiParam, ApiResponse, ApiTags } from '@nestjs/swagger';

import { UpdateUserBodyDto, UpdateUserDto, FindUserByIdDto } from '@libs/common-dto';
import { AuthPermission } from '@libs/common-enum';
import { ListUsersResponse, UserResponse } from '@libs/common-response';

import { Permissions } from '../../../decorators/permissions.decorator';
import { AuthProxy } from '../auth.proxy';

@ApiBearerAuth()
@ApiTags('Auth')
@Controller('auth/users')
export class UsersController {
  constructor(private readonly authProxy: AuthProxy) {}

  @Get()
  @Permissions(AuthPermission.USERS_READ)
  @HttpCode(HttpStatus.OK)
  @ApiResponse({ status: HttpStatus.OK, type: ListUsersResponse, description: 'Human team members' })
  @ApiResponse({ status: HttpStatus.UNAUTHORIZED, description: 'Missing or invalid token' })
  list(): Promise<ListUsersResponse> {
    return this.authProxy.request<void, ListUsersResponse>('auth.users.list');
  }

  @Get(':id')
  @Permissions(AuthPermission.USERS_READ)
  @HttpCode(HttpStatus.OK)
  @ApiParam({ name: 'id', description: 'User UUID' })
  @ApiResponse({ status: HttpStatus.OK, type: UserResponse, description: 'Team member details' })
  @ApiResponse({ status: HttpStatus.NOT_FOUND, description: 'User not found' })
  findById(@Param('id') id: string): Promise<UserResponse> {
    const dto: FindUserByIdDto = { id };
    return this.authProxy.request<FindUserByIdDto, UserResponse>('auth.users.find-by-id', dto);
  }

  @Patch(':id')
  @Permissions(AuthPermission.USERS_MANAGE)
  @HttpCode(HttpStatus.OK)
  @ApiParam({ name: 'id', description: 'User UUID' })
  @ApiBody({ type: UpdateUserBodyDto, description: 'Profile or role fields to update' })
  @ApiResponse({ status: HttpStatus.OK, type: UserResponse, description: 'Updated team member' })
  @ApiResponse({ status: HttpStatus.NOT_FOUND, description: 'User not found' })
  @ApiResponse({ status: HttpStatus.FORBIDDEN, description: 'Insufficient permissions or invalid role' })
  update(@Param('id') id: string, @Body() dto: UpdateUserBodyDto): Promise<UserResponse> {
    const payload: UpdateUserDto = { ...dto, id };
    return this.authProxy.request<UpdateUserDto, UserResponse>('auth.users.update', payload);
  }
}
