import type { MigrationInterface, QueryRunner } from 'typeorm';

export class CreateCustomersTable1780610927566 implements MigrationInterface {
  name = 'CreateCustomersTable1780610927566';

  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`
      CREATE TABLE "customers" (
        "id"            CHARACTER VARYING(36)          NOT NULL,
        "domain"        CHARACTER VARYING(255)         NOT NULL,
        "business_name" CHARACTER VARYING(255),
        "identifier"    JSONB,
        "stripe_id"     CHARACTER VARYING(255),
        "location"      JSONB,
        "status"        CHARACTER VARYING(50)          NOT NULL DEFAULT 'ACTIVE',
        "created_at"    TIMESTAMP WITH TIME ZONE       NOT NULL DEFAULT now(),
        "updated_at"    TIMESTAMP WITH TIME ZONE       NOT NULL DEFAULT now(),
        CONSTRAINT "UQ_customers_domain" UNIQUE ("domain"),
        CONSTRAINT "PK_customers" PRIMARY KEY ("id")
      )
    `);
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`DROP TABLE "customers"`);
  }
}
