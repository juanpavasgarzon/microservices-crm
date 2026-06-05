import { Column, CreateDateColumn, Entity, Index, PrimaryColumn, UpdateDateColumn } from 'typeorm';

import type {
  ContactInsights,
  Email,
  Employment,
  Location,
  Phone,
  SocialProfile,
  Verification,
} from '../../app/contact/interfaces';

@Entity('contacts')
@Index('idx_contacts_contact_id', ['contactId'])
@Index('idx_contacts_assigned_to', ['assignedTo'])
@Index('idx_contacts_blacklisted', ['blacklisted'])
export class ContactEntity {
  @PrimaryColumn({ type: 'uuid' })
  id: string;

  @Column({ name: 'transaction_id', type: 'uuid' })
  transactionId: string;

  @Column({ name: 'contact_id', type: 'uuid' })
  contactId: string;

  @Column({ default: false })
  blacklisted: boolean;

  @Column({ name: 'first_name' })
  firstName: string;

  @Column({ name: 'middle_name', nullable: true, default: null })
  middleName: string | null;

  @Column({ name: 'last_name' })
  lastName: string;

  @Column({ nullable: true, default: null })
  gender: string | null;

  @Column({ name: 'birth_year', type: 'int', nullable: true, default: null })
  birthYear: number | null;

  @Column({ name: 'birth_date', type: 'date', nullable: true, default: null })
  birthDate: Date | null;

  @Column({ type: 'jsonb', default: '[]' })
  emails: Email[];

  @Column({ type: 'jsonb', default: '[]' })
  phones: Phone[];

  @Column({ name: 'social_profiles', type: 'jsonb', default: '[]' })
  socialProfiles: SocialProfile[];

  @Column({ type: 'jsonb', nullable: true, default: null })
  location: Location | null;

  @Column({ name: 'current_employment', type: 'jsonb', nullable: true, default: null })
  currentEmployment: Employment | null;

  @Column({ name: 'assigned_to', type: 'uuid', nullable: true, default: null })
  assignedTo: string | null;

  @Column({ type: 'text', nullable: true, default: null })
  summary: string | null;

  @Column({ type: 'jsonb', nullable: true, default: null })
  insights: ContactInsights | null;

  @Column({ type: 'jsonb', nullable: true, default: null })
  verification: Verification | null;

  @Column({ name: 'custom_fields', type: 'jsonb', default: '{}' })
  customFields: Record<string, unknown>;

  @CreateDateColumn({ name: 'created_at', type: 'timestamptz' })
  createdAt: Date;

  @UpdateDateColumn({ name: 'updated_at', type: 'timestamptz' })
  updatedAt: Date;
}
