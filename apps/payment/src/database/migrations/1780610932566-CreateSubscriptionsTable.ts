import type { MigrationInterface, QueryRunner } from 'typeorm';

export class CreateSubscriptionsTable1780610932566 implements MigrationInterface {
  name = 'CreateSubscriptionsTable1780610932566';

  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`
      CREATE TABLE "subscriptions" (
        "id"          CHARACTER VARYING(36)          NOT NULL,
        "customer_id" CHARACTER VARYING(36)          NOT NULL,
        "tier_id"     CHARACTER VARYING(36)          NOT NULL,
        "status"      CHARACTER VARYING(50)          NOT NULL DEFAULT 'ACTIVE',
        "started_at"  TIMESTAMP WITH TIME ZONE       NOT NULL,
        "ends_at"     TIMESTAMP WITH TIME ZONE,
        "created_at"  TIMESTAMP WITH TIME ZONE       NOT NULL DEFAULT now(),
        "updated_at"  TIMESTAMP WITH TIME ZONE       NOT NULL DEFAULT now(),
        CONSTRAINT "PK_subscriptions" PRIMARY KEY ("id")
      )
    `);

    await queryRunner.query(`
      ALTER TABLE "subscriptions"
        ADD CONSTRAINT "FK_subscriptions_tier_id"
        FOREIGN KEY ("tier_id")
        REFERENCES "tiers" ("id")
        ON DELETE NO ACTION ON UPDATE NO ACTION
    `);

    await queryRunner.query(`CREATE INDEX "IDX_subscriptions_customer_id" ON "subscriptions" ("customer_id")`);
    await queryRunner.query(`CREATE INDEX "IDX_subscriptions_tier_id" ON "subscriptions" ("tier_id")`);
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`DROP INDEX "IDX_subscriptions_tier_id"`);
    await queryRunner.query(`DROP INDEX "IDX_subscriptions_customer_id"`);
    await queryRunner.query(`ALTER TABLE "subscriptions" DROP CONSTRAINT "FK_subscriptions_tier_id"`);
    await queryRunner.query(`DROP TABLE "subscriptions"`);
  }
}
