import { Module } from '@nestjs/common';

import { AuthenticateModule } from '../authenticate/authenticate.module';
import { AuthController } from './controllers/auth.controller';
import { GetUserUseCase } from './use-cases/get-user.use-case';
import { LoginUseCase } from './use-cases/login.use-case';

@Module({
  imports: [AuthenticateModule],
  controllers: [AuthController],
  providers: [LoginUseCase, GetUserUseCase],
})
export class AuthModule {}
