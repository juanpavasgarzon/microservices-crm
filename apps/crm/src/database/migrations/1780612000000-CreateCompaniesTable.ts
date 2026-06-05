import { MigrationInterface, QueryRunner, Table, TableIndex } from 'typeorm';

export class CreateCompaniesTable1780612000000 implements MigrationInterface {
  name = 'CreateCompaniesTable1780612000000';

  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.createTable(
      new Table({
        name: 'companies',
        columns: [
          { name: 'id', type: 'uuid', isPrimary: true },
          { name: 'transaction_id', type: 'uuid', isNullable: false },
          { name: 'name', type: 'varchar', isNullable: false },
          { name: 'type', type: 'varchar', isNullable: false },
          { name: 'industry', type: 'varchar', isNullable: true, default: null },
          { name: 'size', type: 'varchar', isNullable: true, default: null },
          { name: 'external_ids', type: 'jsonb', isNullable: true, default: null },
          { name: 'social_profiles', type: 'jsonb', default: "'[]'" },
          { name: 'headquarters', type: 'jsonb', isNullable: true, default: null },
          { name: 'verification', type: 'jsonb', isNullable: true, default: null },
          { name: 'created_at', type: 'timestamptz', default: 'now()' },
          { name: 'updated_at', type: 'timestamptz', default: 'now()' },
        ],
      }),
    );

    await queryRunner.createIndex(
      'companies',
      new TableIndex({ name: 'idx_companies_name', columnNames: ['name'] }),
    );

    await queryRunner.createIndex(
      'companies',
      new TableIndex({ name: 'idx_companies_type', columnNames: ['type'] }),
    );

    await queryRunner.query(`CREATE INDEX idx_companies_social_profiles_gin ON companies USING GIN (social_profiles)`);
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`DROP INDEX IF EXISTS idx_companies_social_profiles_gin`);
    await queryRunner.dropTable('companies');
  }
}
