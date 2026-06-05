import { Inject, Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';

import { generateToken, generateUuid, IUseCase } from '@libs/common-core';
import { ResendEmailDto, SendVerificationEmailDto } from '@libs/common-dto';
import { UserStatus } from '@libs/common-enum';
import { DefaultResponse } from '@libs/common-response';

import authConfig, { AuthConfig } from '../../../config/auth.config';
import { User } from '../../../database/entities/user.entity';
import { VerificationToken } from '../../../database/entities/verification-token.entity';
import { UserNotFoundException } from '../../../exceptions/user-not-found.exception';
import { UserNotPendingException } from '../../../exceptions/user-not-pending.exception';
import { NotificationProxy } from '../../../proxies/notification.proxy';

@Injectable()
export class ResendEmailUseCase implements IUseCase<ResendEmailDto, DefaultResponse> {
  constructor(
    @InjectRepository(User)
    private readonly userRepository: Repository<User>,
    @InjectRepository(VerificationToken)
    private readonly verificationTokenRepository: Repository<VerificationToken>,
    private readonly notificationProxy: NotificationProxy,
    @Inject(authConfig.KEY) private readonly config: AuthConfig,
  ) {}

  async execute(dto: ResendEmailDto): Promise<DefaultResponse> {
    const user = await this.userRepository.findOne({ where: { email: dto.email } });
    if (!user) {
      throw new UserNotFoundException();
    }

    if (user.status !== UserStatus.PENDING_CONFIRMATION) {
      throw new UserNotPendingException();
    }

    const tokenValue = generateToken(6);
    const expiresAt = new Date();
    expiresAt.setHours(expiresAt.getHours() + this.config.verificationTokenExpiryHours);

    const existing = await this.verificationTokenRepository.findOne({ where: { userId: user.id } });

    if (existing) {
      existing.token = tokenValue;
      existing.expiresAt = expiresAt;
      existing.verifiedAt = null;
      await this.verificationTokenRepository.save(existing);
    } else {
      const verificationToken = new VerificationToken();
      verificationToken.id = generateUuid();
      verificationToken.userId = user.id;
      verificationToken.token = tokenValue;
      verificationToken.expiresAt = expiresAt;
      verificationToken.verifiedAt = null;
      await this.verificationTokenRepository.save(verificationToken);
    }

    const verificationLink = `${this.config.appUrl}/verify?token=${tokenValue}`;

    await this.notificationProxy.emit<SendVerificationEmailDto>('notification.send-verification-email', {
      recipientEmail: user.email,
      firstName: user.firstName,
      token: tokenValue,
      verificationLink,
    });

    return {
      success: true,
      message: 'Verification email sent successfully',
    };
  }
}
