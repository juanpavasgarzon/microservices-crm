import { Inject, Injectable, Logger, OnModuleDestroy } from '@nestjs/common';
import { join } from 'path';
import { DataSource } from 'typeorm';

import databaseConfig, { DatabaseConfig } from '../config/database.config';
import tenantConfig, { TenantConfig } from '../config/tenant.config';

@Injectable()
export class TenantConnectionManager implements OnModuleDestroy {
  private readonly logger = new Logger(TenantConnectionManager.name);
  private readonly connections = new Map<string, DataSource>();
  private readonly maxSize: number;
  private readonly minConnections: number;
  private readonly maxConnections: number;

  constructor(
    @Inject(databaseConfig.KEY) private readonly dbConfig: DatabaseConfig,
    @Inject(tenantConfig.KEY) tenantCfg: TenantConfig,
  ) {
    this.maxSize = tenantCfg.poolMaxTenants;
    this.minConnections = tenantCfg.poolMinConnectionsPerTenant;
    this.maxConnections = tenantCfg.poolMaxConnectionsPerTenant;
  }

  async getConnection(customerId: string): Promise<DataSource> {
    if (this.connections.has(customerId)) {
      const ds = this.connections.get(customerId);
      // LRU: mover al final
      this.connections.delete(customerId);
      this.connections.set(customerId, ds);
      return ds;
    }

    if (this.connections.size >= this.maxSize) {
      await this.evictOldest();
    }

    const dataSource = this.buildDataSource(customerId);
    await dataSource.initialize();
    this.connections.set(customerId, dataSource);

    this.logger.log(`Tenant connection initialized: tenant_${customerId}`);

    return dataSource;
  }

  async onModuleDestroy(): Promise<void> {
    const destroyPromises = [...this.connections.values()].map((ds) => ds.destroy());
    await Promise.all(destroyPromises);
    this.connections.clear();
    this.logger.log('All tenant connections destroyed');
  }

  private async evictOldest(): Promise<void> {
    const [oldestId, oldestDs] = this.connections.entries().next().value as [string, DataSource];
    this.connections.delete(oldestId);
    await oldestDs.destroy();
    this.logger.log(`Tenant connection evicted: tenant_${oldestId}`);
  }

  private buildDataSource(customerId: string): DataSource {
    return new DataSource({
      type: 'postgres',
      host: this.dbConfig.host,
      port: this.dbConfig.port,
      username: this.dbConfig.username,
      password: this.dbConfig.password,
      database: `tenant_${customerId}`,
      entities: [join(__dirname, 'entities', '*.entity{.ts,.js}')],
      migrations: [join(__dirname, 'migrations', '*{.ts,.js}')],
      synchronize: false,
      logging: false,
      extra: {
        min: this.minConnections,
        max: this.maxConnections,
        idleTimeoutMillis: 30000,
        connectionTimeoutMillis: 5000,
      },
    });
  }
}
