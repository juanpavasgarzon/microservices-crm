import { Module } from '@nestjs/common';

import { TenantConnection } from '../../database/tenant-connection';
import { CustomFieldModule } from '../custom-field/custom-field.module';
import { CompanyService } from './company.service';
import { CompanyController } from './controllers/company.controller';
import { CreateCompanyUseCase } from './use-cases/create-company.use-case';
import { DeleteCompanyUseCase } from './use-cases/delete-company.use-case';
import { FindCompanyByIdUseCase } from './use-cases/find-company-by-id.use-case';
import { ListCompaniesUseCase } from './use-cases/list-companies.use-case';
import { UpdateCompanyUseCase } from './use-cases/update-company.use-case';

@Module({
  imports: [CustomFieldModule],
  controllers: [CompanyController],
  providers: [
    TenantConnection,
    CompanyService,
    CreateCompanyUseCase,
    UpdateCompanyUseCase,
    DeleteCompanyUseCase,
    ListCompaniesUseCase,
    FindCompanyByIdUseCase,
  ],
  exports: [CompanyService],
})
export class CompanyModule {}
