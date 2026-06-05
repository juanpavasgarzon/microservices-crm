import { MigrationInterface, QueryRunner, Table, TableIndex } from 'typeorm';

export class CreateContactsTable1780610935566 implements MigrationInterface {
  name = 'CreateContactsTable1780610935566';

  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.createTable(
      new Table({
        name: 'contacts',
        columns: [
          { name: 'id', type: 'uuid', isPrimary: true },
          { name: 'transaction_id', type: 'uuid', isNullable: false },
          { name: 'contact_id', type: 'uuid', isNullable: false },
          { name: 'blacklisted', type: 'boolean', default: false },
          { name: 'first_name', type: 'varchar', isNullable: false },
          { name: 'middle_name', type: 'varchar', isNullable: true, default: null },
          { name: 'last_name', type: 'varchar', isNullable: false },
          { name: 'gender', type: 'varchar', isNullable: true, default: null },
          { name: 'birth_year', type: 'int', isNullable: true, default: null },
          { name: 'birth_date', type: 'date', isNullable: true, default: null },
          { name: 'emails', type: 'jsonb', default: "'[]'" },
          { name: 'phones', type: 'jsonb', default: "'[]'" },
          { name: 'social_profiles', type: 'jsonb', default: "'[]'" },
          { name: 'location', type: 'jsonb', isNullable: true, default: null },
          { name: 'current_employment', type: 'jsonb', isNullable: true, default: null },
          { name: 'assigned_to', type: 'uuid', isNullable: true, default: null },
          { name: 'summary', type: 'text', isNullable: true, default: null },
          { name: 'insights', type: 'jsonb', isNullable: true, default: null },
          { name: 'verification', type: 'jsonb', isNullable: true, default: null },
          { name: 'created_at', type: 'timestamptz', default: 'now()' },
          { name: 'updated_at', type: 'timestamptz', default: 'now()' },
        ],
      }),
    );

    await queryRunner.createIndex(
      'contacts',
      new TableIndex({ name: 'idx_contacts_contact_id', columnNames: ['contact_id'] }),
    );

    await queryRunner.createIndex(
      'contacts',
      new TableIndex({ name: 'idx_contacts_assigned_to', columnNames: ['assigned_to'] }),
    );

    await queryRunner.createIndex(
      'contacts',
      new TableIndex({ name: 'idx_contacts_blacklisted', columnNames: ['blacklisted'] }),
    );

    await queryRunner.query(`CREATE INDEX idx_contacts_emails_gin ON contacts USING GIN (emails)`);
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`DROP INDEX IF EXISTS idx_contacts_emails_gin`);
    await queryRunner.dropTable('contacts');
  }
}
