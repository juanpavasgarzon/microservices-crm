import { Inject, Injectable } from '@nestjs/common';

import { AbstractProxy } from '@libs/common-core';

import servicesConfig, { ServicesConfig } from '../../config/services.config';

@Injectable()
export class BackOfficeProxy extends AbstractProxy {
  constructor(@Inject(servicesConfig.KEY) config: ServicesConfig) {
    super(config.backOffice.host, config.backOffice.port, BackOfficeProxy.name);
  }
}
