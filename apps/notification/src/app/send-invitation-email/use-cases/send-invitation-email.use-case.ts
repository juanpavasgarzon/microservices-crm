import { Injectable, Logger } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';

import { IUseCase } from '@libs/common-core';
import { SendInvitationEmailDto } from '@libs/common-dto';
import { NotificationStatus, NotificationType } from '@libs/common-enum';

import { NotificationDocument, NotificationEntity } from '../../../database/schemas/notification.schema';
import { MailerService } from '../../../mailer/mailer.service';

@Injectable()
export class SendInvitationEmailUseCase implements IUseCase<SendInvitationEmailDto, void> {
  private readonly logger = new Logger(SendInvitationEmailUseCase.name);

  constructor(
    @InjectModel(NotificationEntity.name)
    private readonly notificationModel: Model<NotificationDocument>,
    private readonly mailerService: MailerService,
  ) {}

  async execute(dto: SendInvitationEmailDto): Promise<void> {
    const notification = new this.notificationModel({
      type: NotificationType.INVITATION_EMAIL,
      recipient: dto.recipientEmail,
      subject: `You have been invited to join ${dto.customerName} on Microservices CRM`,
      payload: {
        customerName: dto.customerName,
        role: dto.role,
        invitationLink: dto.invitationLink,
        invitationToken: dto.invitationToken,
      },
      status: NotificationStatus.PENDING,
      sent_at: null,
    });

    await notification.save();

    try {
      await this.mailerService.send({
        to: dto.recipientEmail,
        subject: `You have been invited to join ${dto.customerName} on Microservices CRM`,
        html: this.buildHtml(dto),
      });

      notification.status = NotificationStatus.SENT;
      notification.sent_at = new Date();
    } catch (err: unknown) {
      this.logger.error(`Failed to send invitation email to ${dto.recipientEmail}:`, err);
      notification.status = NotificationStatus.FAILED;
    }

    await notification.save();
  }

  private buildHtml(dto: SendInvitationEmailDto): string {
    return `
      <div style="font-family: sans-serif; max-width: 600px; margin: 0 auto; padding: 32px;">
        <h1 style="margin: 0 0 8px;">You've been invited to ${dto.customerName}</h1>
        <p style="margin: 0 0 24px; color: #555;">${dto.role}</p>
        <a href="${dto.invitationLink}" style="display: inline-block; padding: 12px 28px; background: #000; color: #fff; text-decoration: none; border-radius: 6px; font-weight: 600;">
          Accept Invitation
        </a>
      </div>
    `;
  }
}
