import { Module } from '@nestjs/common';

import { UsersController } from './controllers/users.controller';
import { FindUserByIdUseCase } from './use-cases/find-user-by-id.use-case';
import { ListUsersUseCase } from './use-cases/list-users.use-case';
import { UpdateUserUseCase } from './use-cases/update-user.use-case';

@Module({
  controllers: [UsersController],
  providers: [ListUsersUseCase, FindUserByIdUseCase, UpdateUserUseCase],
})
export class UsersModule {}
