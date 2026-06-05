import { Inject, Injectable } from '@nestjs/common';

import { AbstractProxy } from '@libs/common-core';

import servicesConfig, { CrmServicesConfig } from '../config/services.config';

@Injectable()
export class PaymentProxy extends AbstractProxy {
  constructor(@Inject(servicesConfig.KEY) config: CrmServicesConfig) {
    super(config.payment.host, config.payment.port, PaymentProxy.name);
  }
}
