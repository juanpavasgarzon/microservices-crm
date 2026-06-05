import { MigrationInterface, QueryRunner, Table, TableForeignKey, TableIndex } from 'typeorm';

export class CreateSuppressionListsTables1780613000000 implements MigrationInterface {
  name = 'CreateSuppressionListsTables1780613000000';

  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.createTable(
      new Table({
        name: 'suppression_lists',
        columns: [
          { name: 'id', type: 'uuid', isPrimary: true },
          { name: 'transaction_id', type: 'uuid', isNullable: false },
          { name: 'name', type: 'varchar', isNullable: false },
          { name: 'description', type: 'text', isNullable: true, default: null },
          { name: 'visibility', type: 'varchar', isNullable: false },
          { name: 'owner_id', type: 'uuid', isNullable: true, default: null },
          { name: 'created_at', type: 'timestamptz', default: 'now()' },
          { name: 'updated_at', type: 'timestamptz', default: 'now()' },
        ],
      }),
    );

    await queryRunner.createIndex(
      'suppression_lists',
      new TableIndex({ name: 'idx_suppression_lists_visibility', columnNames: ['visibility'] }),
    );

    await queryRunner.createIndex(
      'suppression_lists',
      new TableIndex({ name: 'idx_suppression_lists_owner_id', columnNames: ['owner_id'] }),
    );

    await queryRunner.createIndex(
      'suppression_lists',
      new TableIndex({ name: 'idx_suppression_lists_name', columnNames: ['name'] }),
    );

    await queryRunner.query(`
      CREATE UNIQUE INDEX idx_suppression_lists_public_name
      ON suppression_lists (name)
      WHERE visibility = 'public'
    `);

    await queryRunner.query(`
      CREATE UNIQUE INDEX idx_suppression_lists_private_name_owner
      ON suppression_lists (name, owner_id)
      WHERE visibility = 'private'
    `);

    await queryRunner.createTable(
      new Table({
        name: 'suppression_list_contacts',
        columns: [
          { name: 'id', type: 'uuid', isPrimary: true },
          { name: 'list_id', type: 'uuid', isNullable: false },
          { name: 'contact_id', type: 'uuid', isNullable: false },
          { name: 'added_by', type: 'uuid', isNullable: false },
          { name: 'added_at', type: 'timestamptz', default: 'now()' },
        ],
      }),
    );

    await queryRunner.createIndex(
      'suppression_list_contacts',
      new TableIndex({
        name: 'uq_suppression_list_contacts_list_contact',
        columnNames: ['list_id', 'contact_id'],
        isUnique: true,
      }),
    );

    await queryRunner.createIndex(
      'suppression_list_contacts',
      new TableIndex({ name: 'idx_suppression_list_contacts_list_id', columnNames: ['list_id'] }),
    );

    await queryRunner.createIndex(
      'suppression_list_contacts',
      new TableIndex({ name: 'idx_suppression_list_contacts_contact_id', columnNames: ['contact_id'] }),
    );

    await queryRunner.createForeignKey(
      'suppression_list_contacts',
      new TableForeignKey({
        name: 'fk_suppression_list_contacts_list_id',
        columnNames: ['list_id'],
        referencedTableName: 'suppression_lists',
        referencedColumnNames: ['id'],
        onDelete: 'CASCADE',
      }),
    );

    await queryRunner.createForeignKey(
      'suppression_list_contacts',
      new TableForeignKey({
        name: 'fk_suppression_list_contacts_contact_id',
        columnNames: ['contact_id'],
        referencedTableName: 'contacts',
        referencedColumnNames: ['id'],
        onDelete: 'CASCADE',
      }),
    );
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.dropForeignKey('suppression_list_contacts', 'fk_suppression_list_contacts_contact_id');
    await queryRunner.dropForeignKey('suppression_list_contacts', 'fk_suppression_list_contacts_list_id');
    await queryRunner.dropTable('suppression_list_contacts');
    await queryRunner.query(`DROP INDEX IF EXISTS idx_suppression_lists_private_name_owner`);
    await queryRunner.query(`DROP INDEX IF EXISTS idx_suppression_lists_public_name`);
    await queryRunner.dropTable('suppression_lists');
  }
}
