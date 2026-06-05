import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';

import { IUseCase, UserContext } from '@libs/common-core';
import { ROLE_PERMISSIONS, UserRole } from '@libs/common-enum';
import { GetUserResponse } from '@libs/common-response';

import { mapCustomerToResponse } from '../../customer/customer.mapper';
import { User } from '../../../database/entities/user.entity';
import { UserNotFoundException } from '../../../exceptions/user-not-found.exception';

@Injectable()
export class GetUserUseCase implements IUseCase<void, GetUserResponse> {
  constructor(
    @InjectRepository(User)
    private readonly userRepository: Repository<User>,
  ) {}

  async execute(): Promise<GetUserResponse> {
    const authUser = UserContext.get();
    if (!authUser) {
      throw new UserNotFoundException();
    }

    const user = await this.userRepository.findOne({
      where: { id: authUser.id },
      relations: { customer: true },
    });
    if (!user) {
      throw new UserNotFoundException();
    }

    const permissions = ROLE_PERMISSIONS[user.role as UserRole] ?? [];

    return {
      id: user.id,
      email: user.email,
      firstName: user.firstName,
      lastName: user.lastName,
      dialCode: user.dialCode,
      phoneNumber: user.phoneNumber,
      status: user.status,
      customer: mapCustomerToResponse(user.customer),
      permissions,
    };
  }
}
