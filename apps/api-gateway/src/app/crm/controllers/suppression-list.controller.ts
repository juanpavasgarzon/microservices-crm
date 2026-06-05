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
  AddContactsToSuppressionListDto,
  AddSuppressionListContactsBodyDto,
  CreateSuppressionListDto,
  DeleteSuppressionListDto,
  FindSuppressionListByIdDto,
  ListSuppressionListContactsDto,
  ListSuppressionListContactsQueryDto,
  ListSuppressionListsDto,
  RemoveContactsFromSuppressionListDto,
  RemoveSuppressionListContactsBodyDto,
  UpdateSuppressionListBodyDto,
  UpdateSuppressionListDto,
} from '@libs/common-dto';
import { CrmPermission } from '@libs/common-enum';
import {
  ListSuppressionListContactsResponse,
  ListSuppressionListsResponse,
  SuppressionListResponse,
} from '@libs/common-response';

import { ApiKey } from '../../../decorators/api-key.decorator';
import { Permissions } from '../../../decorators/permissions.decorator';
import { CrmProxy } from '../crm.proxy';

@ApiBearerAuth()
@ApiTags('CRM')
@Controller('crm/suppression-lists')
export class SuppressionListController {
  constructor(private readonly crmProxy: CrmProxy) {}

  @Post()
  @ApiKey()
  @Permissions(CrmPermission.SUPPRESSION_LISTS_WRITE)
  @HttpCode(HttpStatus.CREATED)
  @ApiBody({ type: CreateSuppressionListDto, description: 'Suppression list data' })
  @ApiResponse({ status: HttpStatus.CREATED, type: SuppressionListResponse, description: 'Created suppression list' })
  @ApiResponse({ status: HttpStatus.UNAUTHORIZED, description: 'Missing or invalid token' })
  @ApiResponse({ status: HttpStatus.FORBIDDEN, description: 'Insufficient permissions' })
  create(@Body() dto: CreateSuppressionListDto): Promise<SuppressionListResponse> {
    return this.crmProxy.request<CreateSuppressionListDto, SuppressionListResponse>('crm.suppression-list.create', dto);
  }

  @Get()
  @ApiKey()
  @Permissions(CrmPermission.SUPPRESSION_LISTS_READ)
  @HttpCode(HttpStatus.OK)
  @ApiResponse({ status: HttpStatus.OK, type: ListSuppressionListsResponse, description: 'Paginated suppression list page' })
  list(@Query() dto: ListSuppressionListsDto): Promise<ListSuppressionListsResponse> {
    return this.crmProxy.request<ListSuppressionListsDto, ListSuppressionListsResponse>('crm.suppression-list.list', dto);
  }

  @Post(':id/contacts')
  @ApiKey()
  @Permissions(CrmPermission.SUPPRESSION_LISTS_WRITE)
  @HttpCode(HttpStatus.NO_CONTENT)
  @ApiParam({ name: 'id', description: 'Suppression list ID' })
  @ApiBody({ type: AddSuppressionListContactsBodyDto, description: 'Contact IDs to add' })
  @ApiResponse({ status: HttpStatus.NO_CONTENT, description: 'Contacts added to suppression list' })
  @ApiResponse({ status: HttpStatus.NOT_FOUND, description: 'Suppression list or contact not found' })
  @ApiResponse({ status: HttpStatus.CONFLICT, description: 'Contact already in list' })
  @ApiResponse({ status: HttpStatus.FORBIDDEN, description: 'Insufficient permissions or access denied' })
  addContacts(@Param('id') id: string, @Body() dto: AddSuppressionListContactsBodyDto): Promise<void> {
    const payload: AddContactsToSuppressionListDto = { ...dto, listId: id };
    return this.crmProxy.request<AddContactsToSuppressionListDto, void>('crm.suppression-list.add-contacts', payload);
  }

  @Delete(':id/contacts')
  @ApiKey()
  @Permissions(CrmPermission.SUPPRESSION_LISTS_WRITE)
  @HttpCode(HttpStatus.NO_CONTENT)
  @ApiParam({ name: 'id', description: 'Suppression list ID' })
  @ApiBody({ type: RemoveSuppressionListContactsBodyDto, description: 'Contact IDs to remove' })
  @ApiResponse({ status: HttpStatus.NO_CONTENT, description: 'Contacts removed from suppression list' })
  @ApiResponse({ status: HttpStatus.NOT_FOUND, description: 'Suppression list or contact membership not found' })
  @ApiResponse({ status: HttpStatus.FORBIDDEN, description: 'Insufficient permissions or access denied' })
  removeContacts(@Param('id') id: string, @Body() dto: RemoveSuppressionListContactsBodyDto): Promise<void> {
    const payload: RemoveContactsFromSuppressionListDto = { listId: id, contactIds: dto.contactIds };
    return this.crmProxy.request<RemoveContactsFromSuppressionListDto, void>(
      'crm.suppression-list.remove-contacts',
      payload,
    );
  }

  @Get(':id/contacts')
  @ApiKey()
  @Permissions(CrmPermission.SUPPRESSION_LISTS_READ)
  @HttpCode(HttpStatus.OK)
  @ApiParam({ name: 'id', description: 'Suppression list ID' })
  @ApiResponse({
    status: HttpStatus.OK,
    type: ListSuppressionListContactsResponse,
    description: 'Paginated contacts in suppression list',
  })
  @ApiResponse({ status: HttpStatus.NOT_FOUND, description: 'Suppression list not found' })
  @ApiResponse({ status: HttpStatus.FORBIDDEN, description: 'Access denied' })
  listContacts(
    @Param('id') id: string,
    @Query() dto: ListSuppressionListContactsQueryDto,
  ): Promise<ListSuppressionListContactsResponse> {
    const payload: ListSuppressionListContactsDto = { ...dto, listId: id };
    return this.crmProxy.request<ListSuppressionListContactsDto, ListSuppressionListContactsResponse>(
      'crm.suppression-list.list-contacts',
      payload,
    );
  }

  @Patch(':id')
  @ApiKey()
  @Permissions(CrmPermission.SUPPRESSION_LISTS_WRITE)
  @HttpCode(HttpStatus.OK)
  @ApiParam({ name: 'id', description: 'Suppression list ID' })
  @ApiBody({ type: UpdateSuppressionListBodyDto, description: 'Fields to update' })
  @ApiResponse({ status: HttpStatus.OK, type: SuppressionListResponse, description: 'Updated suppression list' })
  @ApiResponse({ status: HttpStatus.NOT_FOUND, description: 'Suppression list not found' })
  @ApiResponse({ status: HttpStatus.FORBIDDEN, description: 'Insufficient permissions or access denied' })
  update(
    @Param('id') id: string,
    @Body() dto: UpdateSuppressionListBodyDto,
  ): Promise<SuppressionListResponse> {
    const payload: UpdateSuppressionListDto = { ...dto, id };
    return this.crmProxy.request<UpdateSuppressionListDto, SuppressionListResponse>('crm.suppression-list.update', payload);
  }

  @Delete(':id')
  @ApiKey()
  @Permissions(CrmPermission.SUPPRESSION_LISTS_DELETE)
  @HttpCode(HttpStatus.NO_CONTENT)
  @ApiParam({ name: 'id', description: 'Suppression list ID' })
  @ApiResponse({ status: HttpStatus.NO_CONTENT, description: 'Suppression list deleted' })
  @ApiResponse({ status: HttpStatus.NOT_FOUND, description: 'Suppression list not found' })
  @ApiResponse({ status: HttpStatus.FORBIDDEN, description: 'Insufficient permissions or access denied' })
  delete(@Param('id') id: string): Promise<void> {
    const dto: DeleteSuppressionListDto = { id };
    return this.crmProxy.request<DeleteSuppressionListDto, void>('crm.suppression-list.delete', dto);
  }

  @Get(':id')
  @ApiKey()
  @Permissions(CrmPermission.SUPPRESSION_LISTS_READ)
  @HttpCode(HttpStatus.OK)
  @ApiParam({ name: 'id', description: 'Suppression list ID' })
  @ApiResponse({ status: HttpStatus.OK, type: SuppressionListResponse, description: 'Suppression list details' })
  @ApiResponse({ status: HttpStatus.NOT_FOUND, description: 'Suppression list not found' })
  @ApiResponse({ status: HttpStatus.FORBIDDEN, description: 'Access denied' })
  findById(@Param('id') id: string): Promise<SuppressionListResponse> {
    const dto: FindSuppressionListByIdDto = { id };
    return this.crmProxy.request<FindSuppressionListByIdDto, SuppressionListResponse>(
      'crm.suppression-list.find-by-id',
      dto,
    );
  }
}
