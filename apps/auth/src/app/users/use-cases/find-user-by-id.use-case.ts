import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Not, Repository } from 'typeorm';

import { CustomerContext, IUseCase } from '@libs/common-core';
import { FindUserByIdDto } from '@libs/common-dto';
import { UserRole } from '@libs/common-enum';
import { UserResponse } from '@libs/common-response';

import { User } from '../../../database/entities/user.entity';
import { UserNotFoundException } from '../../../exceptions/user-not-found.exception';
import { mapUserToResponse } from '../users.mapper';

@Injectable()
export class FindUserByIdUseCase implements IUseCase<FindUserByIdDto, UserResponse> {
  constructor(
    @InjectRepository(User)
    private readonly userRepository: Repository<User>,
  ) {}

  async execute(dto: FindUserByIdDto): Promise<UserResponse> {
    const customer = CustomerContext.get();
    if (!customer) {
      throw new UserNotFoundException();
    }

    const user = await this.userRepository.findOne({
      where: {
        id: dto.id,
        customerId: customer.id,
        role: Not(UserRole.BOT),
      },
    });
    if (!user) {
      throw new UserNotFoundException();
    }

    return mapUserToResponse(user);
  }
}
