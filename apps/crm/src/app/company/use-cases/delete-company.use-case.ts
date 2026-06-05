import { Injectable } from '@nestjs/common';

import { IUseCase } from '@libs/common-core';
import { DeleteCompanyDto } from '@libs/common-dto';

import { TenantConnection } from '../../../database/tenant-connection';
import { CompanyEntity } from '../../../database/entities/company.entity';
import { CompanyNotFoundException } from '../../../exceptions/company-not-found.exception';

@Injectable()
export class DeleteCompanyUseCase implements IUseCase<DeleteCompanyDto, void> {
  constructor(private readonly tenantConnection: TenantConnection) {}

  async execute(dto: DeleteCompanyDto): Promise<void> {
    const repo = await this.tenantConnection.getRepository(CompanyEntity);

    const existing = await repo.findOne({ where: { id: dto.id } });
    if (!existing) {
      throw new CompanyNotFoundException();
    }

    await repo.delete({ id: dto.id });
  }
}
