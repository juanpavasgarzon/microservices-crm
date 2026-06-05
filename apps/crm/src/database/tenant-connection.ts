import { Injectable } from '@nestjs/common';
import { Scope } from '@nestjs/common';
import { ObjectLiteral, Repository, EntityTarget, DataSource } from 'typeorm';

import { CustomerContext } from '@libs/common-core';

import { UnauthorizedException } from '../exceptions';
import { TenantConnectionManager } from './tenant-connection.manager';

@Injectable({ scope: Scope.REQUEST })
export class TenantConnection {
  private _dataSource: DataSource | null = null;

  constructor(private readonly manager: TenantConnectionManager) {}

  async getRepository<T extends ObjectLiteral>(entity: EntityTarget<T>): Promise<Repository<T>> {
    if (!this._dataSource) {
      const customer = CustomerContext.get();
      if (!customer) {
        throw new UnauthorizedException();
      }
      this._dataSource = await this.manager.getConnection(customer.id);
    }
    return this._dataSource.getRepository(entity);
  }
}
