import { Inject, Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { IsNull, Repository } from 'typeorm';

import { CustomerContext, generateToken, generateUuid, IUseCase } from '@libs/common-core';
import { ResendInvitationDto, SendInvitationEmailDto } from '@libs/common-dto';
import { UserStatus } from '@libs/common-enum';
import { DefaultResponse } from '@libs/common-response';

import authConfig, { AuthConfig } from '../../../config/auth.config';
import { Customer } from '../../../database/entities/customer.entity';
import { Invitation } from '../../../database/entities/invitation.entity';
import { User } from '../../../database/entities/user.entity';
import { VerificationToken } from '../../../database/entities/verification-token.entity';
import { InvitationNotFoundException } from '../../../exceptions/invitation-not-found.exception';
import { UserNotFoundException } from '../../../exceptions/user-not-found.exception';
import { UserNotPendingException } from '../../../exceptions/user-not-pending.exception';
import { NotificationProxy } from '../../../proxies/notification.proxy';

@Injectable()
export class ResendInvitationUseCase implements IUseCase<ResendInvitationDto, DefaultResponse> {
  constructor(
    @InjectRepository(User)
    private readonly userRepository: Repository<User>,
    @InjectRepository(Invitation)
    private readonly invitationRepository: Repository<Invitation>,
    @InjectRepository(Customer)
    private readonly customerRepository: Repository<Customer>,
    @InjectRepository(VerificationToken)
    private readonly verificationTokenRepository: Repository<VerificationToken>,
    private readonly notificationProxy: NotificationProxy,
    @Inject(authConfig.KEY) private readonly config: AuthConfig,
  ) {}

  async execute(dto: ResendInvitationDto): Promise<DefaultResponse> {
    const customer = CustomerContext.get();
    if (!customer) {
      throw new InvitationNotFoundException();
    }

    const user = await this.userRepository.findOne({ where: { email: dto.email, customerId: customer.id } });
    if (!user) {
      throw new UserNotFoundException();
    }

    if (user.status !== UserStatus.PENDING_CONFIRMATION) {
      throw new UserNotPendingException();
    }

    const invitation = await this.invitationRepository.findOne({
      where: { userId: user.id, customerId: customer.id, acceptedAt: IsNull() },
    });
    if (!invitation) {
      throw new InvitationNotFoundException();
    }

    const customerEntity = await this.customerRepository.findOne({ where: { id: invitation.customerId } });
    if (!customerEntity) {
      throw new InvitationNotFoundException();
    }

    const tokenValue = generateToken(6);
    const expiresAt = new Date();
    expiresAt.setHours(expiresAt.getHours() + this.config.verificationTokenExpiryHours);

    const existingToken = await this.verificationTokenRepository.findOne({ where: { userId: user.id } });
    if (existingToken) {
      existingToken.token = tokenValue;
      existingToken.expiresAt = expiresAt;
      existingToken.verifiedAt = null;
      await this.verificationTokenRepository.save(existingToken);
    } else {
      const verificationToken = new VerificationToken();
      verificationToken.id = generateUuid();
      verificationToken.userId = user.id;
      verificationToken.token = tokenValue;
      verificationToken.expiresAt = expiresAt;
      verificationToken.verifiedAt = null;
      await this.verificationTokenRepository.save(verificationToken);
    }

    invitation.expiresAt = expiresAt;
    await this.invitationRepository.save(invitation);

    const invitationLink = `${this.config.appUrl}/accept-invitation?token=${tokenValue}`;

    await this.notificationProxy.emit<SendInvitationEmailDto>('notification.send-invitation-email', {
      recipientEmail: user.email,
      customerName: customerEntity.businessName ?? customerEntity.domain,
      role: invitation.role,
      invitationLink,
      invitationToken: tokenValue,
    });

    return {
      success: true,
      message: 'Invitation email sent successfully',
    };
  }
}
