import { Module } from '@nestjs/common';

import { CompanyModule } from './company/company.module';
import { ConfigEnvironmentModule } from './config-environment/config-environment.module';
import { ContactModule } from './contact/contact.module';
import { CustomFieldModule } from './custom-field/custom-field.module';
import { SuppressionListModule } from './suppression-list/suppression-list.module';

@Module({
  imports: [ConfigEnvironmentModule, CustomFieldModule, ContactModule, CompanyModule, SuppressionListModule],
})
export class CrmAppModule {}
