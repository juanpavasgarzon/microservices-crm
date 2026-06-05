import { Module } from '@nestjs/common';

import { TenantConnection } from '../../database/tenant-connection';
import { CustomFieldService } from './custom-field.service';
import { CustomFieldController } from './controllers/custom-field.controller';
import { CreateCustomFieldUseCase } from './use-cases/create-custom-field.use-case';
import { DeactivateCustomFieldUseCase } from './use-cases/deactivate-custom-field.use-case';
import { FindCustomFieldByIdUseCase } from './use-cases/find-custom-field-by-id.use-case';
import { ListCustomFieldsUseCase } from './use-cases/list-custom-fields.use-case';
import { UpdateCustomFieldUseCase } from './use-cases/update-custom-field.use-case';
import { ValidateCustomFieldsUseCase } from './use-cases/validate-custom-fields.use-case';

@Module({
  controllers: [CustomFieldController],
  providers: [
    TenantConnection,
    CustomFieldService,
    CreateCustomFieldUseCase,
    UpdateCustomFieldUseCase,
    DeactivateCustomFieldUseCase,
    FindCustomFieldByIdUseCase,
    ListCustomFieldsUseCase,
    ValidateCustomFieldsUseCase,
  ],
  exports: [CustomFieldService],
})
export class CustomFieldModule {}
