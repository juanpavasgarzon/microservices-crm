import { UserResponse } from '@libs/common-response';

import { User } from '../../database/entities/user.entity';

export function mapUserToResponse(user: User): UserResponse {
  return {
    id: user.id,
    email: user.email,
    firstName: user.firstName,
    lastName: user.lastName,
    dialCode: user.dialCode,
    phoneNumber: user.phoneNumber,
    role: user.role,
    status: user.status,
    createdAt: user.createdAt,
  };
}
