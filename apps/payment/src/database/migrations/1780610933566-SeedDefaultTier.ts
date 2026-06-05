import type { MigrationInterface, QueryRunner } from 'typeorm';

const DEFAULT_TIER_ID = '019e947f-a139-7aa2-a80c-fd176ff80bef';

export class SeedDefaultTier1780610933566 implements MigrationInterface {
  name = 'SeedDefaultTier1780610933566';

  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`
      INSERT INTO public.tiers
        (id, "name", description, is_default, created_at, updated_at)
      VALUES (
        '${DEFAULT_TIER_ID}',
        'Free',
        'Free Tier Subcription',
        true,
        '2026-06-04 16:17:51.429',
        '2026-06-04 16:17:51.429'
      )
    `);
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`DELETE FROM public.tiers WHERE id = '${DEFAULT_TIER_ID}'`);
  }
}
