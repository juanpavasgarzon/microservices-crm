import { Module } from '@nestjs/common';

import { CompanyController } from './controllers/company.controller';
import { ConfigEnvironmentController } from './controllers/config-environment.controller';
import { ContactController } from './controllers/contact.controller';
import { CustomFieldController } from './controllers/custom-field.controller';
import { SuppressionListController } from './controllers/suppression-list.controller';
import { CrmProxy } from './crm.proxy';

@Module({
  controllers: [
    ConfigEnvironmentController,
    ContactController,
    CompanyController,
    SuppressionListController,
    CustomFieldController,
  ],
  providers: [CrmProxy],
  exports: [CrmProxy],
})
export class CrmModule {}
