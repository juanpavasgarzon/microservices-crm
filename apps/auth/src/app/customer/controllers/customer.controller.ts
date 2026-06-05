import { Controller } from '@nestjs/common';
import { MessagePattern, Payload } from '@nestjs/microservices';

import { UpdateCustomerBodyDto } from '@libs/common-dto';
import { CustomerResponse } from '@libs/common-response';

import { GetCustomerUseCase } from '../use-cases/get-customer.use-case';
import { UpdateCustomerUseCase } from '../use-cases/update-customer.use-case';

@Controller()
export class CustomerController {
  constructor(
    private readonly getCustomerUseCase: GetCustomerUseCase,
    private readonly updateCustomerUseCase: UpdateCustomerUseCase,
  ) {}

  @MessagePattern({ cmd: 'auth.customer.get' })
  get(): Promise<CustomerResponse> {
    return this.getCustomerUseCase.execute();
  }

  @MessagePattern({ cmd: 'auth.customer.update' })
  update(@Payload() dto: UpdateCustomerBodyDto): Promise<CustomerResponse> {
    return this.updateCustomerUseCase.execute(dto);
  }
}
