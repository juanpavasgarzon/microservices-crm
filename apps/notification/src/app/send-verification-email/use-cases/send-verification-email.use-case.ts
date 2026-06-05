import { Injectable, Logger } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';

import { IUseCase } from '@libs/common-core';
import { SendVerificationEmailDto } from '@libs/common-dto';
import { NotificationStatus, NotificationType } from '@libs/common-enum';

import { NotificationDocument, NotificationEntity } from '../../../database/schemas/notification.schema';
import { MailerService } from '../../../mailer/mailer.service';

@Injectable()
export class SendVerificationEmailUseCase implements IUseCase<SendVerificationEmailDto, void> {
  private readonly logger = new Logger(SendVerificationEmailUseCase.name);

  constructor(
    @InjectModel(NotificationEntity.name)
    private readonly notificationModel: Model<NotificationDocument>,
    private readonly mailerService: MailerService,
  ) {}

  async execute(dto: SendVerificationEmailDto): Promise<void> {
    const notification = new this.notificationModel({
      type: NotificationType.VERIFICATION_EMAIL,
      recipient: dto.recipientEmail,
      subject: 'Verify your Microservices CRM account',
      payload: {
        firstName: dto.firstName,
        token: dto.token,
        verificationLink: dto.verificationLink,
      },
      status: NotificationStatus.PENDING,
      sent_at: null,
    });

    await notification.save();

    try {
      await this.mailerService.send({
        to: dto.recipientEmail,
        subject: 'Verify your Microservices CRM account',
        html: this.buildHtml(dto),
      });

      notification.status = NotificationStatus.SENT;
      notification.sent_at = new Date();
    } catch (err: unknown) {
      this.logger.error(`Failed to send verification email to ${dto.recipientEmail}:`, err);
      notification.status = NotificationStatus.FAILED;
    }

    await notification.save();
  }

  private buildHtml(dto: SendVerificationEmailDto): string {
    return `
      <div style="font-family: sans-serif; max-width: 600px; margin: 0 auto; padding: 32px;">
        <h1 style="margin: 0 0 24px;">Verify your Microservices CRM account</h1>
        <div style="font-size: 36px; font-weight: bold; letter-spacing: 10px; padding: 20px; background: #f4f4f4; text-align: center; border-radius: 6px; margin-bottom: 24px;">
          ${dto.token}
        </div>
        <a href="${dto.verificationLink}" style="display: inline-block; padding: 12px 28px; background: #000; color: #fff; text-decoration: none; border-radius: 6px; font-weight: 600;">
          Verify Account
        </a>
      </div>
    `;
  }
}
