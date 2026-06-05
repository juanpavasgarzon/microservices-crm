import { Module } from '@nestjs/common';

import { NotificationProxy } from './notification.proxy';

@Module({
  providers: [NotificationProxy],
  exports: [NotificationProxy],
})
export class NotificationModule {}
