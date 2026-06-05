import { Module } from '@nestjs/common';
import { APP_GUARD, APP_INTERCEPTOR } from '@nestjs/core';

import { HttpContextInterceptor } from '@libs/common-core';

import { AuthGuard } from '../guards/auth.guard';
import { AuthModule } from './auth/auth.module';
import { BackOfficeModule } from './back-office/back-office.module';
import { HealthModule } from './health/health.module';
import { CrmModule } from './crm/crm.module';
import { NotificationModule } from './notification/notification.module';
import { PaymentModule } from './payment/payment.module';

@Module({
  imports: [
    HealthModule,
    AuthModule,
    BackOfficeModule,
    CrmModule,
    NotificationModule,
    PaymentModule,
  ],
  providers: [
    { provide: APP_GUARD, useClass: AuthGuard },
    { provide: APP_INTERCEPTOR, useClass: HttpContextInterceptor },
  ],
})
export class AppModule {}
