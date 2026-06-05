import { Inject, Injectable, Logger, OnModuleInit } from '@nestjs/common';
import type { Transporter } from 'nodemailer';
import * as nodemailer from 'nodemailer';

import mailerConfig, { MailerConfig } from '../config/mailer.config';

export interface MailOptions {
  to: string;
  subject: string;
  html: string;
}

@Injectable()
export class MailerService implements OnModuleInit {
  private readonly logger = new Logger(MailerService.name);
  private transporter: Transporter;

  constructor(@Inject(mailerConfig.KEY) private readonly config: MailerConfig) {}

  onModuleInit(): void {
    this.transporter = nodemailer.createTransport({
      host: this.config.host,
      port: this.config.port,
      secure: this.config.secure,
      auth: {
        user: this.config.user,
        pass: this.config.password,
      },
    });

    this.transporter.verify().catch((err: unknown) => {
      this.logger.warn(`SMTP connection could not be verified: ${(err as Error).message}`);
    });
  }

  async send(options: MailOptions): Promise<void> {
    console.log(this.config.from);
    console.log(options.to);
    console.log(options.subject);
    console.log(options.html);
    await this.transporter.sendMail({
      from: this.config.from,
      to: options.to,
      subject: options.subject,
      html: options.html,
    });
  }
}
