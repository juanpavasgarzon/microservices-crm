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
  CreateCompanyDto,
  DeleteCompanyDto,
  FindCompanyByIdDto,
  ListCompaniesDto,
  UpdateCompanyBodyDto,
  UpdateCompanyDto,
} from '@libs/common-dto';
import { CrmPermission } from '@libs/common-enum';
import { CompanyResponse, ListCompaniesResponse } from '@libs/common-response';

import { ApiKey } from '../../../decorators/api-key.decorator';
import { Permissions } from '../../../decorators/permissions.decorator';
import { CrmProxy } from '../crm.proxy';

@ApiBearerAuth()
@ApiTags('CRM')
@Controller('crm/companies')
export class CompanyController {
  constructor(private readonly crmProxy: CrmProxy) {}

  @Post()
  @ApiKey()
  @Permissions(CrmPermission.COMPANIES_WRITE)
  @HttpCode(HttpStatus.CREATED)
  @ApiBody({ type: CreateCompanyDto, description: 'Company data' })
  @ApiResponse({ status: HttpStatus.CREATED, type: CompanyResponse, description: 'Created company' })
  @ApiResponse({ status: HttpStatus.UNAUTHORIZED, description: 'Missing or invalid token' })
  create(@Body() dto: CreateCompanyDto): Promise<CompanyResponse> {
    return this.crmProxy.request<CreateCompanyDto, CompanyResponse>('crm.company.create', dto);
  }

  @Patch(':id')
  @ApiKey()
  @Permissions(CrmPermission.COMPANIES_WRITE)
  @HttpCode(HttpStatus.OK)
  @ApiParam({ name: 'id', description: 'Company ID' })
  @ApiBody({ type: UpdateCompanyBodyDto, description: 'Fields to update' })
  @ApiResponse({ status: HttpStatus.OK, type: CompanyResponse, description: 'Updated company' })
  @ApiResponse({ status: HttpStatus.NOT_FOUND, description: 'Company not found' })
  update(@Param('id') id: string, @Body() dto: UpdateCompanyBodyDto): Promise<CompanyResponse> {
    const payload: UpdateCompanyDto = { ...dto, id };
    return this.crmProxy.request<UpdateCompanyDto, CompanyResponse>('crm.company.update', payload);
  }

  @Delete(':id')
  @ApiKey()
  @Permissions(CrmPermission.COMPANIES_DELETE)
  @HttpCode(HttpStatus.NO_CONTENT)
  @ApiParam({ name: 'id', description: 'Company ID' })
  @ApiResponse({ status: HttpStatus.NO_CONTENT, description: 'Company deleted' })
  @ApiResponse({ status: HttpStatus.NOT_FOUND, description: 'Company not found' })
  delete(@Param('id') id: string): Promise<void> {
    const dto: DeleteCompanyDto = { id };
    return this.crmProxy.request<DeleteCompanyDto, void>('crm.company.delete', dto);
  }

  @Get()
  @ApiKey()
  @Permissions(CrmPermission.COMPANIES_READ)
  @HttpCode(HttpStatus.OK)
  @ApiResponse({ status: HttpStatus.OK, type: ListCompaniesResponse, description: 'Paginated company list' })
  list(@Query() dto: ListCompaniesDto): Promise<ListCompaniesResponse> {
    return this.crmProxy.request<ListCompaniesDto, ListCompaniesResponse>('crm.company.list', dto);
  }

  @Get(':id')
  @ApiKey()
  @Permissions(CrmPermission.COMPANIES_READ)
  @HttpCode(HttpStatus.OK)
  @ApiParam({ name: 'id', description: 'Company ID' })
  @ApiResponse({ status: HttpStatus.OK, type: CompanyResponse, description: 'Company details' })
  @ApiResponse({ status: HttpStatus.NOT_FOUND, description: 'Company not found' })
  findById(@Param('id') id: string): Promise<CompanyResponse> {
    const dto: FindCompanyByIdDto = { id };
    return this.crmProxy.request<FindCompanyByIdDto, CompanyResponse>('crm.company.find-by-id', dto);
  }
}
