import type { MigrationInterface, QueryRunner } from 'typeorm';

export class CreateApiKeysTable1780616000000 implements MigrationInterface {
  name = 'CreateApiKeysTable1780616000000';

  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`
      ALTER TABLE "users"
        ADD COLUMN "notifications_enabled" BOOLEAN NOT NULL DEFAULT true
    `);

    await queryRunner.query(`
      CREATE TABLE "api_keys" (
        "id"                  CHARACTER VARYING(36)        NOT NULL,
        "customer_id"         CHARACTER VARYING(36)        NOT NULL,
        "bot_user_id"         CHARACTER VARYING(36)        NOT NULL,
        "name"                CHARACTER VARYING(100)       NOT NULL,
        "key_prefix"          CHARACTER VARYING(32)        NOT NULL,
        "key_hash"            CHARACTER VARYING(64)        NOT NULL,
        "created_by_user_id"  CHARACTER VARYING(36)        NOT NULL,
        "status"              CHARACTER VARYING(50)        NOT NULL DEFAULT 'ACTIVE',
        "expires_at"          TIMESTAMP WITH TIME ZONE,
        "last_used_at"        TIMESTAMP WITH TIME ZONE,
        "created_at"          TIMESTAMP WITH TIME ZONE     NOT NULL DEFAULT now(),
        CONSTRAINT "PK_api_keys" PRIMARY KEY ("id")
      )
    `);

    await queryRunner.query(`
      CREATE INDEX "IDX_api_keys_key_hash" ON "api_keys" ("key_hash")
    `);

    await queryRunner.query(`
      CREATE INDEX "IDX_api_keys_customer_id" ON "api_keys" ("customer_id")
    `);

    await queryRunner.query(`
      ALTER TABLE "api_keys"
        ADD CONSTRAINT "FK_api_keys_bot_user_id"
        FOREIGN KEY ("bot_user_id")
        REFERENCES "users" ("id")
        ON DELETE NO ACTION ON UPDATE NO ACTION
    `);

    await queryRunner.query(`
      ALTER TABLE "api_keys"
        ADD CONSTRAINT "FK_api_keys_created_by_user_id"
        FOREIGN KEY ("created_by_user_id")
        REFERENCES "users" ("id")
        ON DELETE NO ACTION ON UPDATE NO ACTION
    `);
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`ALTER TABLE "api_keys" DROP CONSTRAINT "FK_api_keys_created_by_user_id"`);
    await queryRunner.query(`ALTER TABLE "api_keys" DROP CONSTRAINT "FK_api_keys_bot_user_id"`);
    await queryRunner.query(`DROP INDEX "IDX_api_keys_customer_id"`);
    await queryRunner.query(`DROP INDEX "IDX_api_keys_key_hash"`);
    await queryRunner.query(`DROP TABLE "api_keys"`);
    await queryRunner.query(`ALTER TABLE "users" DROP COLUMN "notifications_enabled"`);
  }
}
