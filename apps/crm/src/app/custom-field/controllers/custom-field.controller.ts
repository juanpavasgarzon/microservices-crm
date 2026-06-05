import { Controller } from '@nestjs/common';
import { MessagePattern, Payload } from '@nestjs/microservices';

import {
  CreateCustomFieldDto,
  DeactivateCustomFieldDto,
  FindCustomFieldByIdDto,
  ListCustomFieldsDto,
  UpdateCustomFieldDto,
} from '@libs/common-dto';
import { CustomFieldResponse, ListCustomFieldsResponse } from '@libs/common-response';

import { CreateCustomFieldUseCase } from '../use-cases/create-custom-field.use-case';
import { DeactivateCustomFieldUseCase } from '../use-cases/deactivate-custom-field.use-case';
import { FindCustomFieldByIdUseCase } from '../use-cases/find-custom-field-by-id.use-case';
import { ListCustomFieldsUseCase } from '../use-cases/list-custom-fields.use-case';
import { UpdateCustomFieldUseCase } from '../use-cases/update-custom-field.use-case';

@Controller()
export class CustomFieldController {
  constructor(
    private readonly createCustomFieldUseCase: CreateCustomFieldUseCase,
    private readonly updateCustomFieldUseCase: UpdateCustomFieldUseCase,
    private readonly deactivateCustomFieldUseCase: DeactivateCustomFieldUseCase,
    private readonly findCustomFieldByIdUseCase: FindCustomFieldByIdUseCase,
    private readonly listCustomFieldsUseCase: ListCustomFieldsUseCase,
  ) {}

  @MessagePattern({ cmd: 'crm.custom-field.create' })
  create(@Payload() dto: CreateCustomFieldDto): Promise<CustomFieldResponse> {
    return this.createCustomFieldUseCase.execute(dto);
  }

  @MessagePattern({ cmd: 'crm.custom-field.update' })
  update(@Payload() dto: UpdateCustomFieldDto): Promise<CustomFieldResponse> {
    return this.updateCustomFieldUseCase.execute(dto);
  }

  @MessagePattern({ cmd: 'crm.custom-field.deactivate' })
  deactivate(@Payload() dto: DeactivateCustomFieldDto): Promise<void> {
    return this.deactivateCustomFieldUseCase.execute(dto);
  }

  @MessagePattern({ cmd: 'crm.custom-field.list' })
  list(@Payload() dto: ListCustomFieldsDto): Promise<ListCustomFieldsResponse> {
    return this.listCustomFieldsUseCase.execute(dto);
  }

  @MessagePattern({ cmd: 'crm.custom-field.find-by-id' })
  findById(@Payload() dto: FindCustomFieldByIdDto): Promise<CustomFieldResponse> {
    return this.findCustomFieldByIdUseCase.execute(dto);
  }
}
