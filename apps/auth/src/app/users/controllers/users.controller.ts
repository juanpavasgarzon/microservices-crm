import { Controller } from '@nestjs/common';
import { MessagePattern, Payload } from '@nestjs/microservices';

import { FindUserByIdDto, UpdateUserDto } from '@libs/common-dto';
import { ListUsersResponse, UserResponse } from '@libs/common-response';

import { FindUserByIdUseCase } from '../use-cases/find-user-by-id.use-case';
import { ListUsersUseCase } from '../use-cases/list-users.use-case';
import { UpdateUserUseCase } from '../use-cases/update-user.use-case';

@Controller()
export class UsersController {
  constructor(
    private readonly listUsersUseCase: ListUsersUseCase,
    private readonly findUserByIdUseCase: FindUserByIdUseCase,
    private readonly updateUserUseCase: UpdateUserUseCase,
  ) {}

  @MessagePattern({ cmd: 'auth.users.list' })
  list(): Promise<ListUsersResponse> {
    return this.listUsersUseCase.execute();
  }

  @MessagePattern({ cmd: 'auth.users.find-by-id' })
  findById(@Payload() dto: FindUserByIdDto): Promise<UserResponse> {
    return this.findUserByIdUseCase.execute(dto);
  }

  @MessagePattern({ cmd: 'auth.users.update' })
  update(@Payload() dto: UpdateUserDto): Promise<UserResponse> {
    return this.updateUserUseCase.execute(dto);
  }
}
