import type { MigrationInterface, QueryRunner } from 'typeorm';

import { generateUuid } from '@libs/common-core';
import { TierLimitKey } from '@libs/common-enum';

const DEFAULT_TIER_ID = '019e947f-a139-7aa2-a80c-fd176ff80bef';

const DEFAULT_TIER_LIMITS: ReadonlyArray<{ key: TierLimitKey; value: string }> = [
  { key: TierLimitKey.CONTACTS, value: '2000' },
  { key: TierLimitKey.USERS, value: '10' },
  { key: TierLimitKey.STORAGE, value: '1024' },
  { key: TierLimitKey.VERIFICATIONS, value: '1000' },
  { key: TierLimitKey.UPLOADS, value: '250' },
];

export class SeedDefaultTierLimits1780610934566 implements MigrationInterface {
  name = 'SeedDefaultTierLimits1780610934566';

  public async up(queryRunner: QueryRunner): Promise<void> {
    for (const limit of DEFAULT_TIER_LIMITS) {
      const limitId = generateUuid();

      await queryRunner.query(`
        INSERT INTO public.tier_limits
          (id, tier_id, key, value, created_at)
        VALUES (
          '${limitId}',
          '${DEFAULT_TIER_ID}',
          '${limit.key}',
          '${limit.value}',
          now()
        )
      `);
    }
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`DELETE FROM public.tier_limits WHERE tier_id = '${DEFAULT_TIER_ID}'`);
  }
}
