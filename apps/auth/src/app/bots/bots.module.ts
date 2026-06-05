import { Module } from '@nestjs/common';

import { BotsController } from './controllers/bots.controller';
import { ListBotsUseCase } from './use-cases/list-bots.use-case';

@Module({
  controllers: [BotsController],
  providers: [ListBotsUseCase],
})
export class BotsModule {}
