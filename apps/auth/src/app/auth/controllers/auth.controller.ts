import { Controller } from "@nestjs/common";
import { LoginUseCase } from "../use-cases/login.use-case";
import { MessagePattern, Payload } from "@nestjs/microservices";
import { LoginDto } from "@libs/common-dto";
import { GetUserResponse, LoginResponse } from "@libs/common-response";
import { GetUserUseCase } from "../use-cases/get-user.use-case";

@Controller()
export class AuthController {
  constructor(
    private readonly loginUseCase: LoginUseCase,
    private readonly getUserUseCase: GetUserUseCase,
  ) { }

  @MessagePattern({ cmd: 'auth.login' })
  login(@Payload() dto: LoginDto): Promise<LoginResponse> {
    return this.loginUseCase.execute(dto);
  }

  @MessagePattern({ cmd: 'auth.get-user' })
  getUser(): Promise<GetUserResponse> {
    return this.getUserUseCase.execute();
  }
}
