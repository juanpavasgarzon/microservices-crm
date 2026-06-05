import { Injectable } from '@nestjs/common';

import { IUseCase, paginateCursorQuery } from '@libs/common-core';
import { ListCompaniesDto } from '@libs/common-dto';
import { ListCompaniesResponse } from '@libs/common-response';

import { TenantConnection } from '../../../database/tenant-connection';
import { CompanyEntity } from '../../../database/entities/company.entity';
import { COMPANY_FILTER_FIELDS } from '../company.filter-fields';
import { CompanyService } from '../company.service';

@Injectable()
export class ListCompaniesUseCase implements IUseCase<ListCompaniesDto, ListCompaniesResponse> {
  constructor(
    private readonly tenantConnection: TenantConnection,
    private readonly companyService: CompanyService,
  ) {}

  async execute(dto: ListCompaniesDto): Promise<ListCompaniesResponse> {
    const repo = await this.tenantConnection.getRepository(CompanyEntity);

    const page = await paginateCursorQuery({
      createQueryBuilder: () => repo.createQueryBuilder('c'),
      filter: dto.filter,
      filterFields: COMPANY_FILTER_FIELDS,
      cursor: dto.cursor,
      limit: dto.limit,
      alias: 'c',
    });

    return {
      items: await this.companyService.toResponseBatch(page.items),
      metadata: page.metadata,
    };
  }
}
