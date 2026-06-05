import { Injectable } from '@nestjs/common';

import { IUseCase } from '@libs/common-core';
import { UpdateCompanyDto } from '@libs/common-dto';
import { CompanyResponse } from '@libs/common-response';
import { CustomFieldEntityType } from '@libs/common-enum';

import { CustomFieldService } from '../../custom-field/custom-field.service';
import { TenantConnection } from '../../../database/tenant-connection';
import { CompanyEntity } from '../../../database/entities/company.entity';
import { CompanyNotFoundException } from '../../../exceptions/company-not-found.exception';
import { mapCompanyToResponse } from '../company.mapper';

@Injectable()
export class UpdateCompanyUseCase implements IUseCase<UpdateCompanyDto, CompanyResponse> {
  constructor(
    private readonly tenantConnection: TenantConnection,
    private readonly customFieldService: CustomFieldService,
  ) {}

  async execute(dto: UpdateCompanyDto): Promise<CompanyResponse> {
    const repo = await this.tenantConnection.getRepository(CompanyEntity);

    const existing = await repo.findOne({ where: { id: dto.id } });
    if (!existing) {
      throw new CompanyNotFoundException();
    }

    const { id, customFields, ...fields } = dto;
    const updatePayload: Partial<CompanyEntity> = { ...fields };

    if (customFields !== undefined) {
      updatePayload.customFields = await this.customFieldService.validateForCompany(customFields, existing.customFields);
    }

    await repo.update({ id }, updatePayload);

    const updated = await repo.findOne({ where: { id } });
    if (!updated) {
      throw new CompanyNotFoundException();
    }

    const response = mapCompanyToResponse(updated);
    response.customFields = await this.customFieldService.mapValuesToResponse(
      updated.customFields ?? {},
      CustomFieldEntityType.COMPANY,
    );

    return response;
  }
}
