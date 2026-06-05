import { Inject, Injectable } from '@nestjs/common';

import { AbstractProxy } from '@libs/common-core';

import servicesConfig, { ServicesConfig } from '../../config/services.config';

@Injectable()
export class NotificationProxy extends AbstractProxy {
  constructor(@Inject(servicesConfig.KEY) config: ServicesConfig) {
    super(config.notification.host, config.notification.port, NotificationProxy.name);
  }
}
