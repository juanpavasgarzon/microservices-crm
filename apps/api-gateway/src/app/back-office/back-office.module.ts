import { Module } from '@nestjs/common';

import { BackOfficeProxy } from './back-office.proxy';

@Module({
  providers: [BackOfficeProxy],
  exports: [BackOfficeProxy],
})
export class BackOfficeModule {}
