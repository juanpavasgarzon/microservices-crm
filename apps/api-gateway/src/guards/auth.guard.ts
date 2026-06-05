import { CanActivate, ExecutionContext, Injectable } from '@nestjs/common';
import { Reflector } from '@nestjs/core';

import type { HttpContextRequest } from '@libs/common-core';
import { Permission, ROLE_PERMISSIONS, UserRole } from '@libs/common-enum';

import { AuthScheme } from '@libs/common-enum';
import { AuthenticateResponse } from '@libs/common-response';

import { IS_API_KEY_KEY } from '../decorators/api-key.decorator';
import { IS_PUBLIC_KEY } from '../decorators/public.decorator';
import { PERMISSIONS_KEY } from '../decorators/permissions.decorator';
import { ForbiddenException } from '../exceptions/forbidden.exception';
import { UnauthorizedException } from '../exceptions/unauthorized.exception';

@Injectable()
export class AuthGuard implements CanActivate {
  constructor(private readonly reflector: Reflector) {}

  canActivate(context: ExecutionContext): boolean {
    const isPublic = this.reflector.getAllAndOverride<boolean>(IS_PUBLIC_KEY, [
      context.getHandler(),
      context.getClass(),
    ]);

    if (isPublic) {
      return true;
    }

    const request = context.switchToHttp().getRequest<HttpContextRequest>();
    const user = request.userPayload;

    if (!user) {
      throw new UnauthorizedException();
    }

    const isApiKeyRoute = this.reflector.getAllAndOverride<boolean>(IS_API_KEY_KEY, [
      context.getHandler(),
      context.getClass(),
    ]);

    if (request.authScheme === AuthScheme.API_KEY && !isApiKeyRoute) {
      throw new UnauthorizedException();
    }

    const required = this.reflector.getAllAndOverride<Permission[]>(PERMISSIONS_KEY, [
      context.getHandler(),
      context.getClass(),
    ]);

    if (!required?.length) {
      return true;
    }

    const userPermissions = ROLE_PERMISSIONS[user.role as UserRole] ?? [];
    const hasAll = required.every((permission) => userPermissions.includes(permission));

    if (!hasAll) {
      throw new ForbiddenException();
    }

    return true;
  }
}
