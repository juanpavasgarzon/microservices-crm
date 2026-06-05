import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';

import { CustomerContext, IUseCase } from '@libs/common-core';
import { UpdateCustomerBodyDto } from '@libs/common-dto';
import { CustomerResponse } from '@libs/common-response';

import { Customer } from '../../../database/entities/customer.entity';
import { CustomerNotFoundException } from '../../../exceptions/customer-not-found.exception';
import { mapCustomerToResponse } from '../customer.mapper';

@Injectable()
export class UpdateCustomerUseCase implements IUseCase<UpdateCustomerBodyDto, CustomerResponse> {
  constructor(
    @InjectRepository(Customer)
    private readonly customerRepository: Repository<Customer>,
  ) {}

  async execute(dto: UpdateCustomerBodyDto): Promise<CustomerResponse> {
    const customerId = CustomerContext.getCustomerId();
    if (!customerId) {
      throw new CustomerNotFoundException();
    }

    const existing = await this.customerRepository.findOne({ where: { id: customerId } });
    if (!existing) {
      throw new CustomerNotFoundException();
    }

    const updatePayload: Partial<Customer> = {};

    if (dto.businessName !== undefined) {
      updatePayload.businessName = dto.businessName;
    }

    if (dto.identifier !== undefined) {
      updatePayload.identifier = dto.identifier;
    }

    if (dto.location !== undefined) {
      updatePayload.location = dto.location;
    }

    await this.customerRepository.update({ id: customerId }, updatePayload);

    const updated = await this.customerRepository.findOne({ where: { id: customerId } });
    if (!updated) {
      throw new CustomerNotFoundException();
    }

    return mapCustomerToResponse(updated);
  }
}
