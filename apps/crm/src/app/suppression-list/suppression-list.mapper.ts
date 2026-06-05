import { SuppressionListResponse } from '@libs/common-response';

import { SuppressionListEntity } from '../../database/entities/suppression-list.entity';

export function mapSuppressionListToResponse(
  entity: SuppressionListEntity,
  contactCount: number,
): SuppressionListResponse {
  return {
    id: entity.id,
    transactionId: entity.transactionId,
    name: entity.name,
    description: entity.description ?? undefined,
    visibility: entity.visibility,
    ownerId: entity.ownerId ?? undefined,
    contactCount,
    createdAt: entity.createdAt,
    updatedAt: entity.updatedAt,
  };
}
