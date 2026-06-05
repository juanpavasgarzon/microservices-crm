import type { MigrationInterface, QueryRunner } from 'typeorm';

export class CreateTiersTable1780610930566 implements MigrationInterface {
  name = 'CreateTiersTable1780610930566';

  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`
      CREATE TABLE "tiers" (
        "id"          CHARACTER VARYING(36)          NOT NULL,
        "name"        CHARACTER VARYING(100)         NOT NULL,
        "description" TEXT,
        "is_default"  BOOLEAN                        NOT NULL DEFAULT false,
        "created_at"  TIMESTAMP WITH TIME ZONE       NOT NULL DEFAULT now(),
        "updated_at"  TIMESTAMP WITH TIME ZONE       NOT NULL DEFAULT now(),
        CONSTRAINT "PK_tiers" PRIMARY KEY ("id")
      )
    `);

    await queryRunner.query(`
      CREATE UNIQUE INDEX "UQ_tiers_is_default"
        ON "tiers" ("is_default")
        WHERE "is_default" = true
    `);
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`DROP INDEX "UQ_tiers_is_default"`);
    await queryRunner.query(`DROP TABLE "tiers"`);
  }
}
