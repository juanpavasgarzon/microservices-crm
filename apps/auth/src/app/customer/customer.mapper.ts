import { CustomerResponse } from '@libs/common-response';

import { Customer } from '../../database/entities/customer.entity';

export function mapCustomerToResponse(entity: Customer): CustomerResponse {
  return {
    id: entity.id,
    domain: entity.domain,
    businessName: entity.businessName ?? undefined,
    identifier: entity.identifier ?? undefined,
    stripeId: entity.stripeId ?? undefined,
    location: entity.location ?? undefined,
    status: entity.status,
    createdAt: entity.createdAt,
    updatedAt: entity.updatedAt,
  };
}
