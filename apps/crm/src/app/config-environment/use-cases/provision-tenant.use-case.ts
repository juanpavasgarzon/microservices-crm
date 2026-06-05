import { Inject, Injectable, Logger } from '@nestjs/common';
import { Pool, PoolClient } from 'pg';

import { IUseCase } from '@libs/common-core';
import { ProvisionTenantDto } from '@libs/common-dto';
import { ProvisionTenantResponse } from '@libs/common-response';

import { ADMIN_POOL } from '../../../database/database.module';
import { TenantConnectionManager } from '../../../database/tenant-connection.manager';
import { TenantProvisioningFailedException } from '../../../exceptions/tenant-provisioning-failed.exception';
import { TenantProvisioningInProgressException } from '../../../exceptions/tenant-provisioning-in-progress.exception';
import { ProvisioningLockService } from '../../../redis/provisioning-lock.service';

@Injectable()
export class ProvisionTenantUseCase implements IUseCase<ProvisionTenantDto, ProvisionTenantResponse> {
  private readonly logger = new Logger(ProvisionTenantUseCase.name);

  constructor(
    private readonly tenantConnectionManager: TenantConnectionManager,
    private readonly provisioningLockService: ProvisioningLockService,
    @Inject(ADMIN_POOL) private readonly adminPool: Pool,
  ) {}

  async execute(dto: ProvisionTenantDto): Promise<ProvisionTenantResponse> {
    const tenantDbName = `tenant_${dto.customerId}`;

    const lockValue = await this.provisioningLockService.acquire(dto.customerId);
    if (!lockValue) {
      throw new TenantProvisioningInProgressException();
    }

    try {
      const alreadyExists = await this.checkDatabaseExists(tenantDbName);
      if (!alreadyExists) {
        await this.createDatabase(tenantDbName);
        this.logger.log(`Tenant database created: ${tenantDbName}`);
      } else {
        this.logger.log(`Tenant database already exists: ${tenantDbName}`);
      }

      try {
        const dataSource = await this.tenantConnectionManager.getConnection(dto.customerId);
        await dataSource.runMigrations();
        this.logger.log(`Migrations executed for: ${tenantDbName}`);
      } catch (err: unknown) {
        this.logger.error(`Failed to run migrations for ${tenantDbName}:`, err);
        throw new TenantProvisioningFailedException();
      }

      return {
        success: true,
        tenantDatabase: tenantDbName,
        message: alreadyExists ? 'Tenant already provisioned. Migrations verified.' : 'Tenant provisioned successfully.',
      };
    } finally {
      await this.provisioningLockService.release(dto.customerId, lockValue);
    }
  }

  private async checkDatabaseExists(dbName: string): Promise<boolean> {
    const client: PoolClient = await this.adminPool.connect();

    try {
      const result = await client.query<{ exists: string }>('SELECT 1 FROM pg_database WHERE datname = $1', [dbName]);
      return result.rows.length > 0;
    } finally {
      client.release();
    }
  }

  private async createDatabase(dbName: string): Promise<void> {
    const client: PoolClient = await this.adminPool.connect();

    try {
      await client.query(`CREATE DATABASE "${dbName}"`);
    } catch (err: unknown) {
      if ((err as { code?: string }).code === '42P04') {
        return;
      }

      this.logger.error(`Failed to create database ${dbName}:`, err);
      throw new TenantProvisioningFailedException();
    } finally {
      client.release();
    }
  }
}
