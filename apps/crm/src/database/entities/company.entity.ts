import { Column, CreateDateColumn, Entity, Index, PrimaryColumn, UpdateDateColumn } from 'typeorm';

import { CompanyType } from '@libs/common-enum';

import type { Address, ExternalIds, SocialProfile, VerificationMetadata } from '../../app/company/interfaces';

@Entity('companies')
@Index('idx_companies_name', ['name'])
@Index('idx_companies_type', ['type'])
export class CompanyEntity {
  @PrimaryColumn({ type: 'uuid' })
  id: string;

  @Column({ name: 'transaction_id', type: 'uuid' })
  transactionId: string;

  @Column()
  name: string;

  @Column({ type: 'varchar' })
  type: CompanyType;

  @Column({ nullable: true, default: null })
  industry: string | null;

  @Column({ nullable: true, default: null })
  size: string | null;

  @Column({ name: 'external_ids', type: 'jsonb', nullable: true, default: null })
  externalIds: ExternalIds | null;

  @Column({ name: 'social_profiles', type: 'jsonb', default: '[]' })
  socialProfiles: SocialProfile[];

  @Column({ type: 'jsonb', nullable: true, default: null })
  headquarters: Address | null;

  @Column({ type: 'jsonb', nullable: true, default: null })
  verification: VerificationMetadata | null;

  @Column({ name: 'custom_fields', type: 'jsonb', default: '{}' })
  customFields: Record<string, unknown>;

  @CreateDateColumn({ name: 'created_at', type: 'timestamptz' })
  createdAt: Date;

  @UpdateDateColumn({ name: 'updated_at', type: 'timestamptz' })
  updatedAt: Date;
}
