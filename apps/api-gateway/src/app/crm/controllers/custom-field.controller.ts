import {
  Body,
  Controller,
  Delete,
  Get,
  HttpCode,
  HttpStatus,
  Param,
  Patch,
  Post,
  Query,
} from '@nestjs/common';
import { ApiBearerAuth, ApiBody, ApiParam, ApiResponse, ApiTags } from '@nestjs/swagger';

import {
  CreateCustomFieldDto,
  DeactivateCustomFieldDto,
  FindCustomFieldByIdDto,
  ListCustomFieldsDto,
  UpdateCustomFieldBodyDto,
  UpdateCustomFieldDto,
} from '@libs/common-dto';
import { CrmPermission } from '@libs/common-enum';
import { CustomFieldResponse, ListCustomFieldsResponse } from '@libs/common-response';

import { ApiKey } from '../../../decorators/api-key.decorator';
import { Permissions } from '../../../decorators/permissions.decorator';
import { CrmProxy } from '../crm.proxy';

@ApiBearerAuth()
@ApiTags('CRM')
@Controller('crm/custom-fields')
export class CustomFieldController {
  constructor(private readonly crmProxy: CrmProxy) {}

  @Post()
  @Permissions(CrmPermission.CUSTOM_FIELDS_WRITE)
  @HttpCode(HttpStatus.CREATED)
  @ApiBody({ type: CreateCustomFieldDto, description: 'Custom field definition' })
  @ApiResponse({ status: HttpStatus.CREATED, type: CustomFieldResponse, description: 'Created custom field' })
  create(@Body() dto: CreateCustomFieldDto): Promise<CustomFieldResponse> {
    return this.crmProxy.request<CreateCustomFieldDto, CustomFieldResponse>('crm.custom-field.create', dto);
  }

  @Get()
  @ApiKey()
  @Permissions(CrmPermission.CUSTOM_FIELDS_READ)
  @HttpCode(HttpStatus.OK)
  @ApiResponse({ status: HttpStatus.OK, type: ListCustomFieldsResponse, description: 'Paginated custom field list' })
  list(@Query() dto: ListCustomFieldsDto): Promise<ListCustomFieldsResponse> {
    return this.crmProxy.request<ListCustomFieldsDto, ListCustomFieldsResponse>('crm.custom-field.list', dto);
  }

  @Get(':id')
  @ApiKey()
  @Permissions(CrmPermission.CUSTOM_FIELDS_READ)
  @HttpCode(HttpStatus.OK)
  @ApiParam({ name: 'id', description: 'Custom field ID' })
  @ApiResponse({ status: HttpStatus.OK, type: CustomFieldResponse, description: 'Custom field details' })
  findById(@Param('id') id: string): Promise<CustomFieldResponse> {
    const dto: FindCustomFieldByIdDto = { id };
    return this.crmProxy.request<FindCustomFieldByIdDto, CustomFieldResponse>('crm.custom-field.find-by-id', dto);
  }

  @Patch(':id')
  @Permissions(CrmPermission.CUSTOM_FIELDS_WRITE)
  @HttpCode(HttpStatus.OK)
  @ApiParam({ name: 'id', description: 'Custom field ID' })
  @ApiBody({ type: UpdateCustomFieldBodyDto, description: 'Fields to update' })
  @ApiResponse({ status: HttpStatus.OK, type: CustomFieldResponse, description: 'Updated custom field' })
  update(@Param('id') id: string, @Body() dto: UpdateCustomFieldBodyDto): Promise<CustomFieldResponse> {
    const payload: UpdateCustomFieldDto = { ...dto, id };
    return this.crmProxy.request<UpdateCustomFieldDto, CustomFieldResponse>('crm.custom-field.update', payload);
  }

  @Delete(':id')
  @Permissions(CrmPermission.CUSTOM_FIELDS_DELETE)
  @HttpCode(HttpStatus.NO_CONTENT)
  @ApiParam({ name: 'id', description: 'Custom field ID' })
  @ApiResponse({ status: HttpStatus.NO_CONTENT, description: 'Custom field deactivated' })
  deactivate(@Param('id') id: string): Promise<void> {
    const dto: DeactivateCustomFieldDto = { id };
    return this.crmProxy.request<DeactivateCustomFieldDto, void>('crm.custom-field.deactivate', dto);
  }
}
