import { Module } from '@nestjs/common';

import { CustomerController } from './controllers/customer.controller';
import { GetCustomerUseCase } from './use-cases/get-customer.use-case';
import { UpdateCustomerUseCase } from './use-cases/update-customer.use-case';

@Module({
  controllers: [CustomerController],
  providers: [GetCustomerUseCase, UpdateCustomerUseCase],
})
export class CustomerModule {}
