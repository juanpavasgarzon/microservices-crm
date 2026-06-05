import { Column, CreateDateColumn, Entity, JoinColumn, ManyToOne, PrimaryColumn } from 'typeorm';

import { TierEntity } from './tier.entity';

@Entity('tier_limits')
export class TierLimitEntity {
  @PrimaryColumn({ type: 'varchar', length: 36 })
  id: string;

  @Column({ name: 'tier_id', type: 'varchar', length: 36 })
  tierId: string;

  @Column({ type: 'varchar', length: 100 })
  key: string;

  @Column({ type: 'varchar', length: 255 })
  value: string;

  @CreateDateColumn({ name: 'created_at' })
  createdAt: Date;

  @ManyToOne(() => TierEntity, (tier) => tier.limits)
  @JoinColumn({ name: 'tier_id' })
  tier: TierEntity;
}
