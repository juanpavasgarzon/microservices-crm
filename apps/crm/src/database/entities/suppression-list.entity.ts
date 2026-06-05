import { Column, CreateDateColumn, Entity, Index, PrimaryColumn, UpdateDateColumn } from 'typeorm';

import { SuppressionListVisibility } from '@libs/common-enum';

@Entity('suppression_lists')
@Index('idx_suppression_lists_visibility', ['visibility'])
@Index('idx_suppression_lists_owner_id', ['ownerId'])
@Index('idx_suppression_lists_name', ['name'])
export class SuppressionListEntity {
  @PrimaryColumn({ type: 'uuid' })
  id: string;

  @Column({ name: 'transaction_id', type: 'uuid' })
  transactionId: string;

  @Column()
  name: string;

  @Column({ type: 'text', nullable: true, default: null })
  description: string | null;

  @Column({ type: 'varchar' })
  visibility: SuppressionListVisibility;

  @Column({ name: 'owner_id', type: 'uuid', nullable: true, default: null })
  ownerId: string | null;

  @CreateDateColumn({ name: 'created_at', type: 'timestamptz' })
  createdAt: Date;

  @UpdateDateColumn({ name: 'updated_at', type: 'timestamptz' })
  updatedAt: Date;
}
