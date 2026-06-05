import { Module } from '@nestjs/common';

import { AuthModule } from '../app/auth/auth.module';
import { RedisModule } from '../redis/redis.module';
import { AuthenticationMiddleware } from './authentication.middleware';
import { TokenCacheModule } from './token-cache.module';

@Module({
  imports: [AuthModule, RedisModule, TokenCacheModule],
  providers: [AuthenticationMiddleware],
  exports: [AuthModule, TokenCacheModule, AuthenticationMiddleware],
})
export class ContextModule {}
