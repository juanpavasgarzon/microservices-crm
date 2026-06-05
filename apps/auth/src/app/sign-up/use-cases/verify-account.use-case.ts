import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';

import { IUseCase } from '@libs/common-core';
import { AssignFreeSubscriptionDto, ProvisionTenantDto, SendWelcomeEmailDto, VerificationDto } from '@libs/common-dto';
import { UserStatus } from '@libs/common-enum';
import { DefaultResponse, ProvisionTenantResponse, SubscriptionResponse } from '@libs/common-response';

import { User } from '../../../database/entities/user.entity';
import { VerificationToken } from '../../../database/entities/verification-token.entity';
import { TokenExpiredException } from '../../../exceptions/token-expired.exception';
import { TokenNotFoundException } from '../../../exceptions/token-not-found.exception';
import { UserNotFoundException } from '../../../exceptions/user-not-found.exception';
import { UserNotPendingException } from '../../../exceptions/user-not-pending.exception';
import { CrmProxy } from '../../../proxies/crm.proxy';
import { NotificationProxy } from '../../../proxies/notification.proxy';
import { PaymentProxy } from '../../../proxies/payment.proxy';

@Injectable()
export class VerifyAccountUseCase implements IUseCase<VerificationDto, DefaultResponse> {
  constructor(
    @InjectRepository(VerificationToken)
    private readonly verificationTokenRepository: Repository<VerificationToken>,
    @InjectRepository(User)
    private readonly userRepository: Repository<User>,
    private readonly crmProxy: CrmProxy,
    private readonly paymentProxy: PaymentProxy,
    private readonly notificationProxy: NotificationProxy,
  ) {}

  async execute(dto: VerificationDto): Promise<DefaultResponse> {
    const verificationToken = await this.verificationTokenRepository.findOne({ where: { token: dto.token } });
    if (!verificationToken) {
      throw new TokenNotFoundException();
    }

    if (verificationToken.expiresAt < new Date()) {
      throw new TokenExpiredException();
    }

    const user = await this.userRepository.findOne({
      where: { id: verificationToken.userId },
      relations: { customer: true },
    });
    if (!user) {
      throw new UserNotFoundException();
    }

    if (user.status !== UserStatus.PENDING_CONFIRMATION) {
      throw new UserNotPendingException();
    }

    await this.crmProxy.request<ProvisionTenantDto, ProvisionTenantResponse>('crm.provision-tenant', {
      customerId: user.customerId,
    });

    const subscription = await this.paymentProxy.request<AssignFreeSubscriptionDto, SubscriptionResponse>(
      'payment.assign-free-subscription',
      { customerId: user.customerId },
    );

    user.status = UserStatus.OK;
    await this.userRepository.save(user);

    verificationToken.verifiedAt = new Date();
    await this.verificationTokenRepository.save(verificationToken);

    await this.notificationProxy.emit<SendWelcomeEmailDto>('notification.send-welcome-email', {
      recipientEmail: user.email,
      firstName: user.firstName,
      customerName: user.customer.businessName ?? user.customer.domain,
      tierName: subscription.tierName,
      tierLimits: subscription.tierLimits,
    });

    return {
      success: true,
      message: 'Account verified successfully. Welcome to Microservices CRM!',
    };
  }
}
