import { Column, CreateDateColumn, Entity, Index, PrimaryColumn, UpdateDateColumn } from 'typeorm';

import { CustomFieldEntityType, CustomFieldType } from '@libs/common-enum';

@Entity('custom_fields')
@Index('idx_custom_fields_entity_type', ['entityType'])
@Index('idx_custom_fields_active', ['active'])
export class CustomFieldEntity {
  @PrimaryColumn({ type: 'uuid' })
  id: string;

  @Column()
  key: string;

  @Column()
  label: string;

  @Column({ type: 'text', nullable: true, default: null })
  description: string | null;

  @Column({ type: 'varchar' })
  type: CustomFieldType;

  @Column({ name: 'entity_type', type: 'varchar' })
  entityType: CustomFieldEntityType;

  @Column({ default: false })
  required: boolean;

  @Column({ type: 'jsonb', nullable: true, default: null })
  options: string[] | null;

  @Column({ name: 'display_order', type: 'int', default: 0 })
  displayOrder: number;

  @Column({ default: true })
  active: boolean;

  @CreateDateColumn({ name: 'created_at', type: 'timestamptz' })
  createdAt: Date;

  @UpdateDateColumn({ name: 'updated_at', type: 'timestamptz' })
  updatedAt: Date;
}
