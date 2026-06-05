import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';

import { TierEntity } from '../entities/tier.entity';

@Injectable()
export class TierRepository {
  constructor(
    @InjectRepository(TierEntity)
    private readonly repository: Repository<TierEntity>,
  ) {}

  async findDefault(): Promise<TierEntity | null> {
    return this.repository.findOne({ where: { isDefault: true } });
  }

  async findById(id: string): Promise<TierEntity | null> {
    return this.repository.findOne({ where: { id } });
  }
}
