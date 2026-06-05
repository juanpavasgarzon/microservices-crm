import { Column, CreateDateColumn, Entity, OneToMany, PrimaryColumn, UpdateDateColumn } from 'typeorm';

import { CustomerStatus } from '@libs/common-enum';

import type { CustomerLocation, Identifier } from '../../app/customer/interfaces/customer.interfaces';
import { User } from './user.entity';

@Entity('customers')
export class Customer {
  @PrimaryColumn({ type: 'varchar', length: 36 })
  id: string;

  @Column({ type: 'varchar', length: 255, unique: true })
  domain: string;

  @Column({ name: 'business_name', type: 'varchar', length: 255, nullable: true, default: null })
  businessName: string | null;

  @Column({ type: 'jsonb', nullable: true, default: null })
  identifier: Identifier | null;

  @Column({ name: 'stripe_id', type: 'varchar', length: 255, nullable: true, default: null })
  stripeId: string | null;

  @Column({ type: 'jsonb', nullable: true, default: null })
  location: CustomerLocation | null;

  @Column({ type: 'varchar', length: 50, default: CustomerStatus.ACTIVE })
  status: CustomerStatus;

  @CreateDateColumn({ name: 'created_at' })
  createdAt: Date;

  @UpdateDateColumn({ name: 'updated_at' })
  updatedAt: Date;

  @OneToMany(() => User, (user) => user.customer)
  users: User[];
}
