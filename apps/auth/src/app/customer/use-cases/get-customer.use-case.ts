import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';

import { CustomerContext, IUseCase } from '@libs/common-core';
import { CustomerResponse } from '@libs/common-response';

import { Customer } from '../../../database/entities/customer.entity';
import { CustomerNotFoundException } from '../../../exceptions/customer-not-found.exception';
import { mapCustomerToResponse } from '../customer.mapper';

@Injectable()
export class GetCustomerUseCase implements IUseCase<void, CustomerResponse> {
  constructor(
    @InjectRepository(Customer)
    private readonly customerRepository: Repository<Customer>,
  ) {}

  async execute(): Promise<CustomerResponse> {
    const customerId = CustomerContext.getCustomerId();
    if (!customerId) {
      throw new CustomerNotFoundException();
    }

    const customer = await this.customerRepository.findOne({ where: { id: customerId } });
    if (!customer) {
      throw new CustomerNotFoundException();
    }

    return mapCustomerToResponse(customer);
  }
}
