import { forwardRef, Module } from '@nestjs/common';

import { TenantConnection } from '../../database/tenant-connection';
import { CustomFieldModule } from '../custom-field/custom-field.module';
import { CompanyModule } from '../company/company.module';
import { SuppressionListModule } from '../suppression-list/suppression-list.module';
import { ContactService } from './contact.service';
import { ContactController } from './controllers/contact.controller';
import { CreateContactUseCase } from './use-cases/create-contact.use-case';
import { DeleteContactUseCase } from './use-cases/delete-contact.use-case';
import { FindContactByIdUseCase } from './use-cases/find-contact-by-id.use-case';
import { ListContactsUseCase } from './use-cases/list-contacts.use-case';
import { UpdateContactUseCase } from './use-cases/update-contact.use-case';

@Module({
  imports: [CustomFieldModule, CompanyModule, forwardRef(() => SuppressionListModule)],
  controllers: [ContactController],
  providers: [
    TenantConnection,
    ContactService,
    CreateContactUseCase,
    UpdateContactUseCase,
    DeleteContactUseCase,
    ListContactsUseCase,
    FindContactByIdUseCase,
  ],
  exports: [ContactService],
})
export class ContactModule {}
