import { Global, Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';

import databaseConfig, { DatabaseConfig } from '../config/database.config';
import { SubscriptionEntity } from './entities/subscription.entity';
import { TierEntity } from './entities/tier.entity';
import { TierLimitEntity } from './entities/tier-limit.entity';
import { SubscriptionRepository } from './repositories/subscription.repository';
import { TierRepository } from './repositories/tier.repository';

@Global()
@Module({
  imports: [
    TypeOrmModule.forRootAsync({
      inject: [databaseConfig.KEY],
      useFactory: (config: DatabaseConfig) => ({
        type: 'postgres',
        host: config.host,
        port: config.port,
        username: config.username,
        password: config.password,
        database: config.name,
        autoLoadEntities: true,
        synchronize: false,
        logging: false,
        extra: {
          min: config.poolMin,
          max: config.poolMax,
          idleTimeoutMillis: 30000,
          connectionTimeoutMillis: 5000,
        },
      }),
    }),
    TypeOrmModule.forFeature([TierEntity, TierLimitEntity, SubscriptionEntity]),
  ],
  providers: [TierRepository, SubscriptionRepository],
  exports: [TypeOrmModule, TierRepository, SubscriptionRepository],
})
export class DatabaseModule {}
