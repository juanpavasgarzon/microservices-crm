import type { MigrationInterface, QueryRunner } from 'typeorm';

export class CreateVerificationTokensTable1780610929566 implements MigrationInterface {
  name = 'CreateVerificationTokensTable1780610929566';

  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`
      CREATE TABLE "verification_tokens" (
        "id"          CHARACTER VARYING(36)          NOT NULL,
        "user_id"     CHARACTER VARYING(36)          NOT NULL,
        "token"       CHARACTER VARYING(6)           NOT NULL,
        "expires_at"  TIMESTAMP WITH TIME ZONE       NOT NULL,
        "verified_at" TIMESTAMP WITH TIME ZONE,
        "created_at"  TIMESTAMP WITH TIME ZONE       NOT NULL DEFAULT now(),
        CONSTRAINT "PK_verification_tokens" PRIMARY KEY ("id")
      )
    `);

    await queryRunner.query(`
      ALTER TABLE "verification_tokens"
        ADD CONSTRAINT "FK_verification_tokens_user_id"
        FOREIGN KEY ("user_id")
        REFERENCES "users" ("id")
        ON DELETE NO ACTION ON UPDATE NO ACTION
    `);
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`ALTER TABLE "verification_tokens" DROP CONSTRAINT "FK_verification_tokens_user_id"`);
    await queryRunner.query(`DROP TABLE "verification_tokens"`);
  }
}
