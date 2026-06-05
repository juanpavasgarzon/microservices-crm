import { Inject, Injectable } from '@nestjs/common';
import { InjectDataSource } from '@nestjs/typeorm';
import { DataSource, Not } from 'typeorm';

import { CustomerContext, UserContext, generateToken, generateUuid, hashPassword, IUseCase } from '@libs/common-core';
import { InviteUserDto, SendInvitationEmailDto, ValidateTierLimitDto } from '@libs/common-dto';
import { TierLimitKey, UserRole, UserStatus } from '@libs/common-enum';
import { InviteUserResponse } from '@libs/common-response';

import authConfig, { AuthConfig } from '../../../config/auth.config';
import { Invitation } from '../../../database/entities/invitation.entity';
import { Customer } from '../../../database/entities/customer.entity';
import { User } from '../../../database/entities/user.entity';
import { VerificationToken } from '../../../database/entities/verification-token.entity';
import { InvalidRoleAssignmentException } from '../../../exceptions/invalid-role-assignment.exception';
import { UserAlreadyExistsException } from '../../../exceptions/user-already-exists.exception';
import { NotificationProxy } from '../../../proxies/notification.proxy';
import { PaymentProxy } from '../../../proxies/payment.proxy';

@Injectable()
export class InviteUserUseCase implements IUseCase<InviteUserDto, InviteUserResponse> {
  constructor(
    @InjectDataSource()
    private readonly dataSource: DataSource,
    private readonly paymentProxy: PaymentProxy,
    private readonly notificationProxy: NotificationProxy,
    @Inject(authConfig.KEY) private readonly config: AuthConfig,
  ) {}

  async execute(dto: InviteUserDto): Promise<InviteUserResponse> {
    const inviter = UserContext.get();
    const customer = CustomerContext.get();
    if (!inviter || !customer) {
      throw new InvalidRoleAssignmentException();
    }

    this.validateRoleAssignment(inviter.role as UserRole, dto.role);

    const userCount = await this.dataSource.getRepository(User).count({
      where: {
        customerId: customer.id,
        status: Not(UserStatus.SUSPENDED),
        role: Not(UserRole.BOT),
      },
    });

    const validateLimitDto: ValidateTierLimitDto = {
      limitKey: TierLimitKey.USERS,
      currentUsage: userCount,
    };
    await this.paymentProxy.request<ValidateTierLimitDto, void>('payment.validate-tier-limit', validateLimitDto);

    const existingUser = await this.dataSource.getRepository(User).findOne({ where: { email: dto.email } });
    if (existingUser) {
      throw new UserAlreadyExistsException();
    }

    const customerEntity = await this.dataSource.getRepository(Customer).findOne({ where: { id: customer.id } });
    if (!customerEntity) {
      throw new InvalidRoleAssignmentException();
    }

    const tokenValue = generateToken(6);
    const expiresAt = new Date();
    expiresAt.setHours(expiresAt.getHours() + this.config.verificationTokenExpiryHours);

    const temporaryPasswordHash = await hashPassword(generateUuid());

    const result = await this.dataSource.transaction(async (manager) => {
      const user = manager.create(User, {
        id: generateUuid(),
        customerId: customer.id,
        email: dto.email,
        passwordHash: temporaryPasswordHash,
        firstName: dto.first_name,
        lastName: dto.last_name,
        dialCode: dto.dial_code ?? '',
        phoneNumber: dto.phone_number?.toString() ?? '',
        role: dto.role,
        status: UserStatus.PENDING_CONFIRMATION,
      });
      const savedUser = await manager.save(user);

      const invitation = manager.create(Invitation, {
        id: generateUuid(),
        customerId: customer.id,
        userId: savedUser.id,
        invitedById: inviter.id,
        role: dto.role,
        expiresAt,
        acceptedAt: null,
      });
      const savedInvitation = await manager.save(invitation);

      const verificationToken = manager.create(VerificationToken, {
        id: generateUuid(),
        userId: savedUser.id,
        token: tokenValue,
        expiresAt,
        verifiedAt: null,
      });
      await manager.save(verificationToken);

      return {
        invitationId: savedInvitation.id,
        userId: savedUser.id,
        email: savedUser.email,
        role: savedUser.role,
        firstName: savedUser.firstName,
        tokenValue,
      };
    });

    const invitationLink = `${this.config.appUrl}/accept-invitation?token=${result.tokenValue}`;

    await this.notificationProxy.emit<SendInvitationEmailDto>('notification.send-invitation-email', {
      recipientEmail: result.email,
      customerName: customerEntity.businessName ?? customerEntity.domain,
      role: result.role,
      invitationLink,
      invitationToken: result.tokenValue,
    });

    return {
      invitationId: result.invitationId,
      userId: result.userId,
      email: result.email,
      role: result.role,
      message: 'Invitation sent successfully. The user must verify their account to join.',
    };
  }

  private validateRoleAssignment(inviterRole: UserRole, assignedRole: UserRole): void {
    if (assignedRole === UserRole.BOT) {
      throw new InvalidRoleAssignmentException();
    }

    if (inviterRole === UserRole.ADMIN) {
      if (assignedRole === UserRole.MANAGER || assignedRole === UserRole.MEMBER) {
        return;
      }
      throw new InvalidRoleAssignmentException();
    }

    if (inviterRole === UserRole.MANAGER) {
      if (assignedRole === UserRole.MEMBER) {
        return;
      }
      throw new InvalidRoleAssignmentException();
    }

    throw new InvalidRoleAssignmentException();
  }
}
