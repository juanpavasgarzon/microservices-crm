import { Inject, Injectable } from '@nestjs/common';
import { InjectDataSource } from '@nestjs/typeorm';
import { DataSource } from 'typeorm';

import { generateToken, generateUuid, hashPassword, IUseCase } from '@libs/common-core';
import { SendVerificationEmailDto, SignUpDto } from '@libs/common-dto';
import { CustomerStatus, UserRole, UserStatus } from '@libs/common-enum';
import { SignUpResponse } from '@libs/common-response';

import authConfig, { AuthConfig } from '../../../config/auth.config';
import { Customer } from '../../../database/entities/customer.entity';
import { User } from '../../../database/entities/user.entity';
import { VerificationToken } from '../../../database/entities/verification-token.entity';
import { CustomerAlreadyExistsException } from '../../../exceptions/customer-already-exists.exception';
import { UserAlreadyExistsException } from '../../../exceptions/user-already-exists.exception';
import { NotificationProxy } from '../../../proxies/notification.proxy';

@Injectable()
export class SignUpUseCase implements IUseCase<SignUpDto, SignUpResponse> {
  constructor(
    @InjectDataSource()
    private readonly dataSource: DataSource,
    private readonly notificationProxy: NotificationProxy,
    @Inject(authConfig.KEY) private readonly config: AuthConfig,
  ) {}

  async execute(dto: SignUpDto): Promise<SignUpResponse> {
    const domain = dto.email.split('@')[1];

    const result = await this.dataSource.transaction(async (manager) => {
      const existingCustomer = await manager.findOne(Customer, { where: { domain } });
      if (existingCustomer) {
        throw new CustomerAlreadyExistsException();
      }

      const existingUser = await manager.findOne(User, { where: { email: dto.email } });
      if (existingUser) {
        throw new UserAlreadyExistsException();
      }

      const customer = manager.create(Customer, {
        id: generateUuid(),
        domain,
        status: CustomerStatus.ACTIVE,
      });
      const savedCustomer = await manager.save(customer);

      const passwordHash = await hashPassword(dto.password);

      const user = manager.create(User, {
        id: generateUuid(),
        customerId: savedCustomer.id,
        email: dto.email,
        passwordHash,
        firstName: dto.first_name,
        lastName: dto.last_name,
        dialCode: dto.dial_code,
        phoneNumber: dto.phone_number.toString(),
        role: UserRole.ADMIN,
        status: UserStatus.PENDING_CONFIRMATION,
      });
      const savedUser = await manager.save(user);

      const tokenValue = generateToken(6);
      const expiresAt = new Date();
      expiresAt.setHours(expiresAt.getHours() + this.config.verificationTokenExpiryHours);

      const verificationToken = manager.create(VerificationToken, {
        id: generateUuid(),
        userId: savedUser.id,
        token: tokenValue,
        expiresAt,
        verifiedAt: null,
      });
      await manager.save(verificationToken);

      return {
        userId: savedUser.id,
        customerId: savedCustomer.id,
        email: savedUser.email,
        firstName: savedUser.firstName,
        tokenValue,
      };
    });

    const verificationLink = `${this.config.appUrl}/verify?token=${result.tokenValue}`;

    await this.notificationProxy.emit<SendVerificationEmailDto>('notification.send-verification-email', {
      recipientEmail: result.email,
      firstName: result.firstName,
      token: result.tokenValue,
      verificationLink,
    });

    return {
      userId: result.userId,
      customerId: result.customerId,
      email: result.email,
      message: 'Account created successfully. Please check your email to verify your account.',
    };
  }

}
