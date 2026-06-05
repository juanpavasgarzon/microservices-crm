import { Controller } from '@nestjs/common';
import { MessagePattern, Payload } from '@nestjs/microservices';

import {
  CreateCompanyDto,
  DeleteCompanyDto,
  FindCompanyByIdDto,
  ListCompaniesDto,
  UpdateCompanyDto,
} from '@libs/common-dto';
import { CompanyResponse, ListCompaniesResponse } from '@libs/common-response';

import { CreateCompanyUseCase } from '../use-cases/create-company.use-case';
import { DeleteCompanyUseCase } from '../use-cases/delete-company.use-case';
import { FindCompanyByIdUseCase } from '../use-cases/find-company-by-id.use-case';
import { ListCompaniesUseCase } from '../use-cases/list-companies.use-case';
import { UpdateCompanyUseCase } from '../use-cases/update-company.use-case';

@Controller()
export class CompanyController {
  constructor(
    private readonly createCompanyUseCase: CreateCompanyUseCase,
    private readonly updateCompanyUseCase: UpdateCompanyUseCase,
    private readonly deleteCompanyUseCase: DeleteCompanyUseCase,
    private readonly listCompaniesUseCase: ListCompaniesUseCase,
    private readonly findCompanyByIdUseCase: FindCompanyByIdUseCase,
  ) {}

  @MessagePattern({ cmd: 'crm.company.create' })
  create(@Payload() dto: CreateCompanyDto): Promise<CompanyResponse> {
    return this.createCompanyUseCase.execute(dto);
  }

  @MessagePattern({ cmd: 'crm.company.update' })
  update(@Payload() dto: UpdateCompanyDto): Promise<CompanyResponse> {
    return this.updateCompanyUseCase.execute(dto);
  }

  @MessagePattern({ cmd: 'crm.company.delete' })
  delete(@Payload() dto: DeleteCompanyDto): Promise<void> {
    return this.deleteCompanyUseCase.execute(dto);
  }

  @MessagePattern({ cmd: 'crm.company.list' })
  list(@Payload() dto: ListCompaniesDto): Promise<ListCompaniesResponse> {
    return this.listCompaniesUseCase.execute(dto);
  }

  @MessagePattern({ cmd: 'crm.company.find-by-id' })
  findById(@Payload() dto: FindCompanyByIdDto): Promise<CompanyResponse> {
    return this.findCompanyByIdUseCase.execute(dto);
  }
}
