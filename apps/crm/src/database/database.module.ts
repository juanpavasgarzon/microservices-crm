import { Global, Module } from '@nestjs/common';
import { Pool } from 'pg';

import databaseConfig, { DatabaseConfig } from '../config/database.config';
import { TenantConnection } from './tenant-connection';
import { TenantConnectionManager } from './tenant-connection.manager';

export const ADMIN_POOL = Symbol('ADMIN_POOL');

@Global()
@Module({
  providers: [
    TenantConnectionManager,
    TenantConnection,
    {
      provide: ADMIN_POOL,
      inject: [databaseConfig.KEY],
      useFactory: (config: DatabaseConfig): Pool => {
        return new Pool({
          host: config.host,
          port: config.port,
          user: config.username,
          password: config.password,
          database: 'postgres',
          max: 5,
          idleTimeoutMillis: 30000,
          connectionTimeoutMillis: 5000,
        });
      },
    },
  ],
  exports: [TenantConnectionManager, TenantConnection, ADMIN_POOL],
})
export class DatabaseModule {}
