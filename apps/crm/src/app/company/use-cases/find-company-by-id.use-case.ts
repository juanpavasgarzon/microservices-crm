import { Injectable } from '@nestjs/common';

import { IUseCase } from '@libs/common-core';
import { FindCompanyByIdDto } from '@libs/common-dto';
import { CompanyResponse } from '@libs/common-response';

import { TenantConnection } from '../../../database/tenant-connection';
import { CompanyEntity } from '../../../database/entities/company.entity';
import { CompanyNotFoundException } from '../../../exceptions/company-not-found.exception';
import { CompanyService } from '../company.service';

@Injectable()
export class FindCompanyByIdUseCase implements IUseCase<FindCompanyByIdDto, CompanyResponse> {
  constructor(
    private readonly tenantConnection: TenantConnection,
    private readonly companyService: CompanyService,
  ) {}

  async execute(dto: FindCompanyByIdDto): Promise<CompanyResponse> {
    const repo = await this.tenantConnection.getRepository(CompanyEntity);

    const company = await repo.findOne({ where: { id: dto.id } });
    if (!company) {
      throw new CompanyNotFoundException();
    }

    return this.companyService.toResponse(company);
  }
}
