import type { MigrationInterface, QueryRunner } from 'typeorm';

export class CreateUsersTable1780610928566 implements MigrationInterface {
  name = 'CreateUsersTable1780610928566';

  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`
      CREATE TABLE "users" (
        "id"            CHARACTER VARYING(36)        NOT NULL,
        "customer_id"   CHARACTER VARYING(36)        NOT NULL,
        "email"         CHARACTER VARYING(255)       NOT NULL,
        "password_hash" CHARACTER VARYING(500)       NOT NULL,
        "first_name"    CHARACTER VARYING(100)       NOT NULL,
        "last_name"     CHARACTER VARYING(100)       NOT NULL,
        "dial_code"     CHARACTER VARYING(20)        NOT NULL DEFAULT '',
        "phone_number"  CHARACTER VARYING(20)        NOT NULL DEFAULT '',
        "role"          CHARACTER VARYING(50)        NOT NULL DEFAULT 'MEMBER',
        "status"        CHARACTER VARYING(50)        NOT NULL DEFAULT 'PENDING_CONFIRMATION',
        "created_at"    TIMESTAMP WITH TIME ZONE     NOT NULL DEFAULT now(),
        "updated_at"    TIMESTAMP WITH TIME ZONE     NOT NULL DEFAULT now(),
        CONSTRAINT "UQ_users_email" UNIQUE ("email"),
        CONSTRAINT "PK_users" PRIMARY KEY ("id")
      )
    `);

    await queryRunner.query(`
      ALTER TABLE "users"
        ADD CONSTRAINT "FK_users_customer_id"
        FOREIGN KEY ("customer_id")
        REFERENCES "customers" ("id")
        ON DELETE NO ACTION ON UPDATE NO ACTION
    `);
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`ALTER TABLE "users" DROP CONSTRAINT "FK_users_customer_id"`);
    await queryRunner.query(`DROP TABLE "users"`);
  }
}
