import { Inject, Injectable } from '@nestjs/common';

import { AbstractProxy } from '@libs/common-core';

import servicesConfig, { AuthServicesConfig } from '../config/services.config';

@Injectable()
export class CrmProxy extends AbstractProxy {
  constructor(@Inject(servicesConfig.KEY) config: AuthServicesConfig) {
    super(config.crm.host, config.crm.port, CrmProxy.name);
  }
}
