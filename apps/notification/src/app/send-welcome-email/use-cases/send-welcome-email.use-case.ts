import { Injectable, Logger } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';

import { IUseCase } from '@libs/common-core';
import { SendWelcomeEmailDto } from '@libs/common-dto';
import { NotificationStatus, NotificationType } from '@libs/common-enum';

import { NotificationDocument, NotificationEntity } from '../../../database/schemas/notification.schema';
import { MailerService } from '../../../mailer/mailer.service';

@Injectable()
export class SendWelcomeEmailUseCase implements IUseCase<SendWelcomeEmailDto, void> {
  private readonly logger = new Logger(SendWelcomeEmailUseCase.name);

  constructor(
    @InjectModel(NotificationEntity.name)
    private readonly notificationModel: Model<NotificationDocument>,
    private readonly mailerService: MailerService,
  ) {}

  async execute(dto: SendWelcomeEmailDto): Promise<void> {
    const notification = new this.notificationModel({
      type: NotificationType.WELCOME_EMAIL,
      recipient: dto.recipientEmail,
      subject: `Welcome to Microservices CRM, ${dto.firstName}!`,
      payload: {
        firstName: dto.firstName,
        customerName: dto.customerName,
        tierName: dto.tierName,
        tierLimits: dto.tierLimits,
      },
      status: NotificationStatus.PENDING,
      sent_at: null,
    });

    await notification.save();

    try {
      await this.mailerService.send({
        to: dto.recipientEmail,
        subject: `Welcome to Microservices CRM, ${dto.firstName}!`,
        html: this.buildHtml(dto),
      });

      notification.status = NotificationStatus.SENT;
      notification.sent_at = new Date();
    } catch (err: unknown) {
      this.logger.error(`Failed to send welcome email to ${dto.recipientEmail}:`, err);
      notification.status = NotificationStatus.FAILED;
    }

    await notification.save();
  }

  private buildHtml(dto: SendWelcomeEmailDto): string {
    return `
      <div style="font-family: sans-serif; max-width: 600px; margin: 0 auto; padding: 32px;">
        <h1 style="margin: 0 0 8px;">Welcome to Microservices CRM, ${dto.firstName}!</h1>
        <p style="margin: 0 0 24px; color: #555;">${dto.customerName} · ${dto.tierName}</p>
        <a href="https://app.microservices-crm.com" style="display: inline-block; padding: 12px 28px; background: #000; color: #fff; text-decoration: none; border-radius: 6px; font-weight: 600;">
          Get Started
        </a>
      </div>
    `;
  }
}
