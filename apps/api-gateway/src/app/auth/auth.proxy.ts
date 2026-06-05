import { Inject, Injectable } from '@nestjs/common';

import { AbstractProxy } from '@libs/common-core';

import servicesConfig, { ServicesConfig } from '../../config/services.config';

@Injectable()
export class AuthProxy extends AbstractProxy {
  constructor(@Inject(servicesConfig.KEY) config: ServicesConfig) {
    super(config.auth.host, config.auth.port, AuthProxy.name);
  }
}
