import { Inject, Injectable } from '@nestjs/common';

import { AbstractProxy } from '@libs/common-core';

import servicesConfig, { AuthServicesConfig } from '../config/services.config';

@Injectable()
export class PaymentProxy extends AbstractProxy {
  constructor(@Inject(servicesConfig.KEY) config: AuthServicesConfig) {
    super(config.payment.host, config.payment.port, PaymentProxy.name);
  }
}
