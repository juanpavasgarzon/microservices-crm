import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Not, Repository } from 'typeorm';

import { CustomerContext, IUseCase } from '@libs/common-core';
import { UserRole } from '@libs/common-enum';
import { ListUsersResponse } from '@libs/common-response';

import { User } from '../../../database/entities/user.entity';
import { mapUserToResponse } from '../users.mapper';

@Injectable()
export class ListUsersUseCase implements IUseCase<void, ListUsersResponse> {
  constructor(
    @InjectRepository(User)
    private readonly userRepository: Repository<User>,
  ) {}

  async execute(): Promise<ListUsersResponse> {
    const customer = CustomerContext.get();
    if (!customer) {
      return { items: [] };
    }

    const users = await this.userRepository.find({
      where: {
        customerId: customer.id,
        role: Not(UserRole.BOT),
      },
      order: { createdAt: 'DESC' },
    });

    return {
      items: users.map(mapUserToResponse),
    };
  }
}
