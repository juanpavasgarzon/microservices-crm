import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Not, Repository } from 'typeorm';

import { CustomerContext, IUseCase, UserContext } from '@libs/common-core';
import { UpdateUserDto } from '@libs/common-dto';
import { UserRole } from '@libs/common-enum';
import { UserResponse } from '@libs/common-response';

import { User } from '../../../database/entities/user.entity';
import { InvalidRoleAssignmentException } from '../../../exceptions/invalid-role-assignment.exception';
import { UserNotFoundException } from '../../../exceptions/user-not-found.exception';
import { mapUserToResponse } from '../users.mapper';

@Injectable()
export class UpdateUserUseCase implements IUseCase<UpdateUserDto, UserResponse> {
  constructor(
    @InjectRepository(User)
    private readonly userRepository: Repository<User>,
  ) {}

  async execute(dto: UpdateUserDto): Promise<UserResponse> {
    const customer = CustomerContext.get();
    const actor = UserContext.get();
    if (!customer || !actor) {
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

    if (dto.role !== undefined) {
      this.validateRoleAssignment(actor.role as UserRole, dto.role, user.role as UserRole);
      user.role = dto.role;
    }

    if (dto.firstName !== undefined) {
      user.firstName = dto.firstName;
    }

    if (dto.lastName !== undefined) {
      user.lastName = dto.lastName;
    }

    if (dto.dialCode !== undefined) {
      user.dialCode = dto.dialCode;
    }

    if (dto.phoneNumber !== undefined) {
      user.phoneNumber = dto.phoneNumber;
    }

    const updated = await this.userRepository.save(user);

    return mapUserToResponse(updated);
  }

  private validateRoleAssignment(actorRole: UserRole, assignedRole: UserRole, currentRole: UserRole): void {
    if (assignedRole === UserRole.BOT) {
      throw new InvalidRoleAssignmentException();
    }

    if (actorRole === UserRole.ADMIN) {
      if (assignedRole === UserRole.MANAGER || assignedRole === UserRole.MEMBER || assignedRole === UserRole.ADMIN) {
        return;
      }
      throw new InvalidRoleAssignmentException();
    }

    if (actorRole === UserRole.MANAGER) {
      if (currentRole === UserRole.ADMIN) {
        throw new InvalidRoleAssignmentException();
      }

      if (assignedRole === UserRole.MEMBER) {
        return;
      }
      throw new InvalidRoleAssignmentException();
    }

    throw new InvalidRoleAssignmentException();
  }
}
