import { SetMetadata } from '@nestjs/common';

import { Permission } from '@libs/common-enum';

export const PERMISSIONS_KEY = 'permissions';

export const Permissions = (...permissions: Permission[]): ReturnType<typeof SetMetadata> => {
  return SetMetadata(PERMISSIONS_KEY, permissions);
};
