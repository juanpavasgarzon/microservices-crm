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

import { CreateContactDto, DeleteContactDto, FindContactByIdDto, ListContactsDto, UpdateContactBodyDto, UpdateContactDto } from '@libs/common-dto';
import { CrmPermission } from '@libs/common-enum';
import { ContactResponse, ListContactsResponse } from '@libs/common-response';

import { ApiKey } from '../../../decorators/api-key.decorator';
import { Permissions } from '../../../decorators/permissions.decorator';
import { CrmProxy } from '../crm.proxy';

@ApiBearerAuth()
@ApiTags('CRM')
@Controller('crm/contacts')
export class ContactController {
  constructor(private readonly crmProxy: CrmProxy) {}

  @Post()
  @ApiKey()
  @Permissions(CrmPermission.CONTACTS_WRITE)
  @HttpCode(HttpStatus.CREATED)
  @ApiBody({ type: CreateContactDto, description: 'Contact data' })
  @ApiResponse({ status: HttpStatus.CREATED, type: ContactResponse, description: 'Created contact' })
  @ApiResponse({ status: HttpStatus.PAYMENT_REQUIRED, description: 'Tier contact limit reached' })
  @ApiResponse({ status: HttpStatus.UNAUTHORIZED, description: 'Missing or invalid token' })
  create(@Body() dto: CreateContactDto): Promise<ContactResponse> {
    return this.crmProxy.request<CreateContactDto, ContactResponse>('crm.contact.create', dto);
  }

  @Patch(':id')
  @ApiKey()
  @Permissions(CrmPermission.CONTACTS_WRITE)
  @HttpCode(HttpStatus.OK)
  @ApiParam({ name: 'id', description: 'Contact ID' })
  @ApiBody({ type: UpdateContactBodyDto, description: 'Fields to update' })
  @ApiResponse({ status: HttpStatus.OK, type: ContactResponse, description: 'Updated contact' })
  @ApiResponse({ status: HttpStatus.NOT_FOUND, description: 'Contact not found' })
  update(@Param('id') id: string, @Body() dto: UpdateContactBodyDto): Promise<ContactResponse> {
    const payload: UpdateContactDto = { ...dto, id };
    return this.crmProxy.request<UpdateContactDto, ContactResponse>('crm.contact.update', payload);
  }

  @Delete(':id')
  @ApiKey()
  @Permissions(CrmPermission.CONTACTS_DELETE)
  @HttpCode(HttpStatus.NO_CONTENT)
  @ApiParam({ name: 'id', description: 'Contact ID' })
  @ApiResponse({ status: HttpStatus.NO_CONTENT, description: 'Contact deleted' })
  @ApiResponse({ status: HttpStatus.NOT_FOUND, description: 'Contact not found' })
  delete(@Param('id') id: string): Promise<void> {
    const dto: DeleteContactDto = { id };
    return this.crmProxy.request<DeleteContactDto, void>('crm.contact.delete', dto);
  }

  @Get()
  @ApiKey()
  @Permissions(CrmPermission.CONTACTS_READ)
  @HttpCode(HttpStatus.OK)
  @ApiResponse({ status: HttpStatus.OK, type: ListContactsResponse, description: 'Paginated contact list' })
  list(@Query() dto: ListContactsDto): Promise<ListContactsResponse> {
    return this.crmProxy.request<ListContactsDto, ListContactsResponse>('crm.contact.list', dto);
  }

  @Get(':id')
  @ApiKey()
  @Permissions(CrmPermission.CONTACTS_READ)
  @HttpCode(HttpStatus.OK)
  @ApiParam({ name: 'id', description: 'Contact ID' })
  @ApiResponse({ status: HttpStatus.OK, type: ContactResponse, description: 'Contact details' })
  @ApiResponse({ status: HttpStatus.NOT_FOUND, description: 'Contact not found' })
  findById(@Param('id') id: string): Promise<ContactResponse> {
    const dto: FindContactByIdDto = { id };
    return this.crmProxy.request<FindContactByIdDto, ContactResponse>('crm.contact.find-by-id', dto);
  }
}
