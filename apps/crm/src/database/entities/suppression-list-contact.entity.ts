import {
  Column,
  CreateDateColumn,
  Entity,
  Index,
  JoinColumn,
  ManyToOne,
  PrimaryColumn,
  Unique,
} from 'typeorm';

import { ContactEntity } from './contact.entity';
import { SuppressionListEntity } from './suppression-list.entity';

@Entity('suppression_list_contacts')
@Unique('uq_suppression_list_contacts_list_contact', ['listId', 'contactId'])
@Index('idx_suppression_list_contacts_list_id', ['listId'])
@Index('idx_suppression_list_contacts_contact_id', ['contactId'])
export class SuppressionListContactEntity {
  @PrimaryColumn({ type: 'uuid' })
  id: string;

  @Column({ name: 'list_id', type: 'uuid' })
  listId: string;

  @Column({ name: 'contact_id', type: 'uuid' })
  contactId: string;

  @Column({ name: 'added_by', type: 'uuid' })
  addedBy: string;

  @CreateDateColumn({ name: 'added_at', type: 'timestamptz' })
  addedAt: Date;

  @ManyToOne(() => SuppressionListEntity, { onDelete: 'CASCADE' })
  @JoinColumn({ name: 'list_id' })
  list: SuppressionListEntity;

  @ManyToOne(() => ContactEntity, { onDelete: 'CASCADE' })
  @JoinColumn({ name: 'contact_id' })
  contact: ContactEntity;
}
