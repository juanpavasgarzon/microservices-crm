import type { MigrationInterface, QueryRunner } from 'typeorm';

export class CreateInvitationsTable1780615000000 implements MigrationInterface {
  name = 'CreateInvitationsTable1780615000000';

  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`
      CREATE TABLE "invitations" (
        "id"              CHARACTER VARYING(36)          NOT NULL,
        "customer_id"     CHARACTER VARYING(36)          NOT NULL,
        "user_id"         CHARACTER VARYING(36)          NOT NULL,
        "invited_by_id"   CHARACTER VARYING(36)          NOT NULL,
        "role"            CHARACTER VARYING(50)          NOT NULL,
        "expires_at"      TIMESTAMP WITH TIME ZONE       NOT NULL,
        "accepted_at"     TIMESTAMP WITH TIME ZONE,
        "created_at"      TIMESTAMP WITH TIME ZONE       NOT NULL DEFAULT now(),
        CONSTRAINT "PK_invitations" PRIMARY KEY ("id")
      )
    `);

    await queryRunner.query(`
      ALTER TABLE "invitations"
        ADD CONSTRAINT "FK_invitations_customer_id"
        FOREIGN KEY ("customer_id")
        REFERENCES "customers" ("id")
        ON DELETE NO ACTION ON UPDATE NO ACTION
    `);

    await queryRunner.query(`
      ALTER TABLE "invitations"
        ADD CONSTRAINT "FK_invitations_user_id"
        FOREIGN KEY ("user_id")
        REFERENCES "users" ("id")
        ON DELETE NO ACTION ON UPDATE NO ACTION
    `);

    await queryRunner.query(`
      ALTER TABLE "invitations"
        ADD CONSTRAINT "FK_invitations_invited_by_id"
        FOREIGN KEY ("invited_by_id")
        REFERENCES "users" ("id")
        ON DELETE NO ACTION ON UPDATE NO ACTION
    `);
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`ALTER TABLE "invitations" DROP CONSTRAINT "FK_invitations_invited_by_id"`);
    await queryRunner.query(`ALTER TABLE "invitations" DROP CONSTRAINT "FK_invitations_user_id"`);
    await queryRunner.query(`ALTER TABLE "invitations" DROP CONSTRAINT "FK_invitations_customer_id"`);
    await queryRunner.query(`DROP TABLE "invitations"`);
  }
}
