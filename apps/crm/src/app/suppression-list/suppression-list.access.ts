import { UserContext } from '@libs/common-core';
import { SuppressionListVisibility } from '@libs/common-enum';

import { SuppressionListEntity } from '../../database/entities/suppression-list.entity';
import { SuppressionListForbiddenException } from '../../exceptions/suppression-list-forbidden.exception';
import { UnauthorizedException } from '../../exceptions/unauthorized.exception';

export function assertCanReadSuppressionList(list: SuppressionListEntity): void {
  if (list.visibility === SuppressionListVisibility.PUBLIC) {
    return;
  }

  const userId = UserContext.getUserId();
  if (!userId || list.ownerId !== userId) {
    throw new SuppressionListForbiddenException();
  }
}

export function assertCanWriteSuppressionList(list: SuppressionListEntity): void {
  if (list.visibility === SuppressionListVisibility.PUBLIC) {
    return;
  }

  const userId = UserContext.getUserId();
  if (!userId || list.ownerId !== userId) {
    throw new SuppressionListForbiddenException();
  }
}

export function resolvePrivateListOwnerId(): string {
  const userId = UserContext.getUserId();
  if (!userId) {
    throw new UnauthorizedException();
  }

  return userId;
}
