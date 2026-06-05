import { MigrationInterface, QueryRunner, Table, TableIndex } from 'typeorm';

export class CreateCustomFieldsTable1780614000000 implements MigrationInterface {
  name = 'CreateCustomFieldsTable1780614000000';

  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.createTable(
      new Table({
        name: 'custom_fields',
        columns: [
          { name: 'id', type: 'uuid', isPrimary: true },
          { name: 'key', type: 'varchar', isNullable: false },
          { name: 'label', type: 'varchar', isNullable: false },
          { name: 'description', type: 'text', isNullable: true, default: null },
          { name: 'type', type: 'varchar', isNullable: false },
          { name: 'entity_type', type: 'varchar', isNullable: false },
          { name: 'required', type: 'boolean', default: false },
          { name: 'options', type: 'jsonb', isNullable: true, default: null },
          { name: 'display_order', type: 'int', default: 0 },
          { name: 'active', type: 'boolean', default: true },
          { name: 'created_at', type: 'timestamptz', default: 'now()' },
          { name: 'updated_at', type: 'timestamptz', default: 'now()' },
        ],
      }),
    );

    await queryRunner.createIndex(
      'custom_fields',
      new TableIndex({ name: 'idx_custom_fields_entity_type', columnNames: ['entity_type'] }),
    );

    await queryRunner.createIndex(
      'custom_fields',
      new TableIndex({ name: 'idx_custom_fields_active', columnNames: ['active'] }),
    );

    await queryRunner.query(`
      CREATE UNIQUE INDEX idx_custom_fields_key_entity_type
      ON custom_fields (key, entity_type)
    `);

    await queryRunner.query(`
      ALTER TABLE contacts
      ADD COLUMN custom_fields jsonb NOT NULL DEFAULT '{}'
    `);

    await queryRunner.query(`
      ALTER TABLE companies
      ADD COLUMN custom_fields jsonb NOT NULL DEFAULT '{}'
    `);
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`ALTER TABLE companies DROP COLUMN IF EXISTS custom_fields`);
    await queryRunner.query(`ALTER TABLE contacts DROP COLUMN IF EXISTS custom_fields`);
    await queryRunner.query(`DROP INDEX IF EXISTS idx_custom_fields_key_entity_type`);
    await queryRunner.dropTable('custom_fields');
  }
}
