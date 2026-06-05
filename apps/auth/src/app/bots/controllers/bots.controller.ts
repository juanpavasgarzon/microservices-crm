import { Controller } from '@nestjs/common';
import { MessagePattern } from '@nestjs/microservices';

import { ListBotsResponse } from '@libs/common-response';

import { ListBotsUseCase } from '../use-cases/list-bots.use-case';

@Controller()
export class BotsController {
  constructor(private readonly listBotsUseCase: ListBotsUseCase) {}

  @MessagePattern({ cmd: 'auth.bots.list' })
  list(): Promise<ListBotsResponse> {
    return this.listBotsUseCase.execute();
  }
}
