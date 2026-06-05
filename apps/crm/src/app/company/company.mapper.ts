import { CompanyResponse } from '@libs/common-response';

import { CompanyEntity } from '../../database/entities/company.entity';

export function mapCompanyToResponse(entity: CompanyEntity): CompanyResponse {
  return {
    id: entity.id,
    transactionId: entity.transactionId,
    name: entity.name,
    type: entity.type,
    industry: entity.industry ?? undefined,
    size: entity.size ?? undefined,
    externalIds: entity.externalIds ?? undefined,
    socialProfiles: entity.socialProfiles,
    headquarters: entity.headquarters ?? undefined,
    verification: entity.verification ?? undefined,
    customFields: [],
    createdAt: entity.createdAt,
    updatedAt: entity.updatedAt,
  };
}
