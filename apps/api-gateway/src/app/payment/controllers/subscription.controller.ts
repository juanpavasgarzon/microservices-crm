import { Controller, Get, HttpCode, HttpStatus } from '@nestjs/common';
import { ApiBearerAuth, ApiResponse, ApiTags } from '@nestjs/swagger';

import { SubscriptionResponse } from '@libs/common-response';
import { PaymentPermission } from '@libs/common-enum';

import { Permissions } from '../../../decorators/permissions.decorator';
import { PaymentProxy } from '../payment.proxy';

@ApiBearerAuth()
@ApiTags('Payment')
@Controller('payment/subscription')
export class SubscriptionController {
  constructor(private readonly paymentProxy: PaymentProxy) {}

  @Get()
  @Permissions(PaymentPermission.SUBSCRIPTION_READ)
  @HttpCode(HttpStatus.OK)
  @ApiResponse({ status: HttpStatus.OK, description: 'Active subscription with tier and limits' })
  @ApiResponse({ status: HttpStatus.NOT_FOUND, description: 'No subscription found for this customer' })
  @ApiResponse({ status: HttpStatus.UNAUTHORIZED, description: 'Missing or invalid token' })
  getSubscription(): Promise<SubscriptionResponse> {
    return this.paymentProxy.request<void, SubscriptionResponse>('payment.get-subscription');
  }
}
