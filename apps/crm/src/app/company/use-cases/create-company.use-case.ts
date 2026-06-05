import { Injectable } from '@nestjs/common';

import { CorrelationContext, IUseCase, generateUuid } from '@libs/common-core';
import { CreateCompanyDto } from '@libs/common-dto';
import { CompanyResponse } from '@libs/common-response';
import { CustomFieldEntityType } from '@libs/common-enum';

import { CustomFieldService } from '../../custom-field/custom-field.service';
import { TenantConnection } from '../../../database/tenant-connection';
import { CompanyEntity } from '../../../database/entities/company.entity';
import { mapCompanyToResponse } from '../company.mapper';

@Injectable()
export class CreateCompanyUseCase implements IUseCase<CreateCompanyDto, CompanyResponse> {
  constructor(
    private readonly tenantConnection: TenantConnection,
    private readonly customFieldService: CustomFieldService,
  ) {}

  async execute(dto: CreateCompanyDto): Promise<CompanyResponse> {
    const repo = await this.tenantConnection.getRepository(CompanyEntity);

    const customFields = await this.customFieldService.validateForCompany(dto.customFields);

    const company = new CompanyEntity();
    company.id = generateUuid();
    company.transactionId = CorrelationContext.getCorrelationId() ?? generateUuid();
    company.name = dto.name;
    company.type = dto.type;
    company.industry = dto.industry ?? null;
    company.size = dto.size ?? null;
    company.externalIds = dto.externalIds ?? null;
    company.socialProfiles = dto.socialProfiles ?? [];
    company.headquarters = dto.headquarters ?? null;
    company.verification = null;
    company.customFields = customFields;

    const saved = await repo.save(company);
    const response = mapCompanyToResponse(saved);
    response.customFields = await this.customFieldService.mapValuesToResponse(
      saved.customFields ?? {},
      CustomFieldEntityType.COMPANY,
    );

    return response;
  }
}
