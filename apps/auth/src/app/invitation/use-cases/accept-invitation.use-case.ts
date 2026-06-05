import { Inject, Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { IsNull, Repository } from 'typeorm';

import { CustomerContext, hashPassword, IUseCase } from '@libs/common-core';
import { AcceptInvitationDto, SendWelcomeEmailDto } from '@libs/common-dto';
import { UserStatus } from '@libs/common-enum';
import { DefaultResponse, SubscriptionResponse } from '@libs/common-response';

import { Invitation } from '../../../database/entities/invitation.entity';
import { User } from '../../../database/entities/user.entity';
import { VerificationToken } from '../../../database/entities/verification-token.entity';
import { InvitationAlreadyAcceptedException } from '../../../exceptions/invitation-already-accepted.exception';
import { InvitationExpiredException } from '../../../exceptions/invitation-expired.exception';
import { InvitationNotFoundException } from '../../../exceptions/invitation-not-found.exception';
import { TokenExpiredException } from '../../../exceptions/token-expired.exception';
import { TokenNotFoundException } from '../../../exceptions/token-not-found.exception';
import { UserNotFoundException } from '../../../exceptions/user-not-found.exception';
import { UserNotPendingException } from '../../../exceptions/user-not-pending.exception';
import { NotificationProxy } from '../../../proxies/notification.proxy';
import { PaymentProxy } from '../../../proxies/payment.proxy';

@Injectable()
export class AcceptInvitationUseCase implements IUseCase<AcceptInvitationDto, DefaultResponse> {
  constructor(
    @InjectRepository(VerificationToken)
    private readonly verificationTokenRepository: Repository<VerificationToken>,
    @InjectRepository(Invitation)
    private readonly invitationRepository: Repository<Invitation>,
    @InjectRepository(User)
    private readonly userRepository: Repository<User>,
    private readonly paymentProxy: PaymentProxy,
    private readonly notificationProxy: NotificationProxy,
  ) {}

  async execute(dto: AcceptInvitationDto): Promise<DefaultResponse> {
    const verificationToken = await this.verificationTokenRepository.findOne({ where: { token: dto.token } });
    if (!verificationToken) {
      throw new TokenNotFoundException();
    }

    if (verificationToken.expiresAt < new Date()) {
      throw new TokenExpiredException();
    }

    const invitation = await this.invitationRepository.findOne({
      where: { userId: verificationToken.userId, acceptedAt: IsNull() },
    });
    if (!invitation) {
      throw new InvitationNotFoundException();
    }

    if (invitation.expiresAt < new Date()) {
      throw new InvitationExpiredException();
    }

    if (invitation.acceptedAt) {
      throw new InvitationAlreadyAcceptedException();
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

    const passwordHash = await hashPassword(dto.password);
    user.passwordHash = passwordHash;
    user.status = UserStatus.OK;
    await this.userRepository.save(user);

    verificationToken.verifiedAt = new Date();
    await this.verificationTokenRepository.save(verificationToken);

    invitation.acceptedAt = new Date();
    await this.invitationRepository.save(invitation);

    const subscription = await new Promise<SubscriptionResponse>((resolve, reject) => {
      CustomerContext.run({ id: user.customerId }, () => {
        this.paymentProxy.request<void, SubscriptionResponse>('payment.get-subscription').then(resolve).catch(reject);
      });
    });

    await this.notificationProxy.emit<SendWelcomeEmailDto>('notification.send-welcome-email', {
      recipientEmail: user.email,
      firstName: user.firstName,
      customerName: user.customer.businessName ?? user.customer.domain,
      tierName: subscription.tierName,
      tierLimits: subscription.tierLimits,
    });

    return {
      success: true,
      message: 'Invitation accepted successfully. Welcome to Microservices CRM!',
    };
  }
}
