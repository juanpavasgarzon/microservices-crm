import type { MigrationInterface, QueryRunner } from 'typeorm';

export class CreateTierLimitsTable1780610931566 implements MigrationInterface {
  name = 'CreateTierLimitsTable1780610931566';

  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`
      CREATE TABLE "tier_limits" (
        "id"         CHARACTER VARYING(36)           NOT NULL,
        "tier_id"    CHARACTER VARYING(36)           NOT NULL,
        "key"        CHARACTER VARYING(100)          NOT NULL,
        "value"      CHARACTER VARYING(255)          NOT NULL,
        "created_at" TIMESTAMP WITH TIME ZONE        NOT NULL DEFAULT now(),
        CONSTRAINT "UQ_tier_limits_tier_id_key" UNIQUE ("tier_id", "key"),
        CONSTRAINT "PK_tier_limits" PRIMARY KEY ("id")
      )
    `);

    await queryRunner.query(`
      ALTER TABLE "tier_limits"
        ADD CONSTRAINT "FK_tier_limits_tier_id"
        FOREIGN KEY ("tier_id")
        REFERENCES "tiers" ("id")
        ON DELETE NO ACTION ON UPDATE NO ACTION
    `);
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`ALTER TABLE "tier_limits" DROP CONSTRAINT "FK_tier_limits_tier_id"`);
    await queryRunner.query(`DROP TABLE "tier_limits"`);
  }
}
