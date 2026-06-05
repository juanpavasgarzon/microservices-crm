import { Injectable } from '@nestjs/common';
import { In } from 'typeorm';

import { ContactCompanyInputDto, CreateCompanyDto } from '@libs/common-dto';
import { CompanyResponse } from '@libs/common-response';
import { CustomFieldEntityType } from '@libs/common-enum';

import { TenantConnection } from '../../database/tenant-connection';
import { CompanyEntity } from '../../database/entities/company.entity';
import { CompanyNotFoundException } from '../../exceptions/company-not-found.exception';
import { CustomFieldService } from '../custom-field/custom-field.service';
import { CreateCompanyUseCase } from './use-cases/create-company.use-case';
import { mapCompanyToResponse } from './company.mapper';

@Injectable()
export class CompanyService {
  constructor(
    private readonly tenantConnection: TenantConnection,
    private readonly createCompanyUseCase: CreateCompanyUseCase,
    private readonly customFieldService: CustomFieldService,
  ) {}

  async toResponse(entity: CompanyEntity): Promise<CompanyResponse> {
    const [response] = await this.toResponseBatch([entity]);
    return response;
  }

  async toResponseBatch(entities: CompanyEntity[]): Promise<CompanyResponse[]> {
    const baseResponses = entities.map(mapCompanyToResponse);
    const customFieldsBatch = await this.customFieldService.mapValuesBatchToResponse(
      entities.map((entity) => entity.customFields ?? {}),
      CustomFieldEntityType.COMPANY,
    );

    return baseResponses.map((response, index) => ({
      ...response,
      customFields: customFieldsBatch[index],
    }));
  }

  async resolveOrCreate(input: ContactCompanyInputDto): Promise<string> {
    if (input.id) {
      const repo = await this.tenantConnection.getRepository(CompanyEntity);
      const company = await repo.findOne({ where: { id: input.id } });
      if (!company) {
        throw new CompanyNotFoundException();
      }

      return company.id;
    }

    const createDto: CreateCompanyDto = {
      name: input.name!,
      type: input.type!,
      industry: input.industry,
      size: input.size,
      externalIds: input.externalIds,
      socialProfiles: input.socialProfiles,
      headquarters: input.headquarters,
      customFields: input.customFields,
    };

    const created = await this.createCompanyUseCase.execute(createDto);
    return created.id;
  }
}
