import { Inject, Injectable } from '@nestjs/common';

import { AbstractProxy } from '@libs/common-core';

import servicesConfig, { AuthServicesConfig } from '../config/services.config';

@Injectable()
export class NotificationProxy extends AbstractProxy {
  constructor(@Inject(servicesConfig.KEY) config: AuthServicesConfig) {
    super(config.notification.host, config.notification.port, NotificationProxy.name);
  }
}
