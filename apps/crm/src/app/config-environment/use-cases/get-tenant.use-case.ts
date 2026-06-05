import { Inject, Injectable } from '@nestjs/common';
import { Pool, PoolClient } from 'pg';

import { CustomerContext, IUseCase } from '@libs/common-core';
import { TenantInfoResponse } from '@libs/common-response';

import { ADMIN_POOL } from '../../../database/database.module';
import { UnauthorizedException } from '../../../exceptions';

@Injectable()
export class GetTenantUseCase implements IUseCase<void, TenantInfoResponse> {
  constructor(@Inject(ADMIN_POOL) private readonly adminPool: Pool) {}

  async execute(): Promise<TenantInfoResponse> {
    const customer = CustomerContext.get();
    if (!customer) {
      throw new UnauthorizedException();
    }
    const tenantDatabase = `tenant_${customer.id}`;
    const isProvisioned = await this.checkDatabaseExists(tenantDatabase);

    return {
      customerId: customer.id,
      tenantDatabase,
      isProvisioned,
    };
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
}
