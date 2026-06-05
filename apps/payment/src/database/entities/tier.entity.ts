import { Column, CreateDateColumn, Entity, OneToMany, PrimaryColumn, UpdateDateColumn } from 'typeorm';

import { SubscriptionEntity } from './subscription.entity';
import { TierLimitEntity } from './tier-limit.entity';

@Entity('tiers')
export class TierEntity {
  @PrimaryColumn({ type: 'varchar', length: 36 })
  id: string;

  @Column({ type: 'varchar', length: 100 })
  name: string;

  @Column({ type: 'text', nullable: true })
  description: string | null;

  @Column({ name: 'is_default', type: 'boolean', default: false })
  isDefault: boolean;

  @CreateDateColumn({ name: 'created_at' })
  createdAt: Date;

  @UpdateDateColumn({ name: 'updated_at' })
  updatedAt: Date;

  @OneToMany(() => TierLimitEntity, (limit) => limit.tier, { eager: true })
  limits: TierLimitEntity[];

  @OneToMany(() => SubscriptionEntity, (subscription) => subscription.tier)
  subscriptions: SubscriptionEntity[];
}
