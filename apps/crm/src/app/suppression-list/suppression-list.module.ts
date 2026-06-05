import { forwardRef, Module } from '@nestjs/common';

import { TenantConnection } from '../../database/tenant-connection';
import { ContactModule } from '../contact/contact.module';
import { SuppressionListController } from './controllers/suppression-list.controller';
import { SuppressionListService } from './suppression-list.service';
import { AddContactsToSuppressionListUseCase } from './use-cases/add-contacts-to-suppression-list.use-case';
import { CreateSuppressionListUseCase } from './use-cases/create-suppression-list.use-case';
import { DeleteSuppressionListUseCase } from './use-cases/delete-suppression-list.use-case';
import { FindSuppressionListByIdUseCase } from './use-cases/find-suppression-list-by-id.use-case';
import { ListSuppressionListContactsUseCase } from './use-cases/list-suppression-list-contacts.use-case';
import { ListSuppressionListsUseCase } from './use-cases/list-suppression-lists.use-case';
import { RemoveContactsFromSuppressionListUseCase } from './use-cases/remove-contacts-from-suppression-list.use-case';
import { UpdateSuppressionListUseCase } from './use-cases/update-suppression-list.use-case';

@Module({
  imports: [forwardRef(() => ContactModule)],
  controllers: [SuppressionListController],
  providers: [
    TenantConnection,
    SuppressionListService,
    CreateSuppressionListUseCase,
    UpdateSuppressionListUseCase,
    DeleteSuppressionListUseCase,
    FindSuppressionListByIdUseCase,
    ListSuppressionListsUseCase,
    AddContactsToSuppressionListUseCase,
    RemoveContactsFromSuppressionListUseCase,
    ListSuppressionListContactsUseCase,
  ],
  exports: [SuppressionListService],
})
export class SuppressionListModule {}
