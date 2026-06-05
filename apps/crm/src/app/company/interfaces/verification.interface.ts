import { VerificationStatus } from '@libs/common-enum';

export interface VerificationMetadata {
  status: VerificationStatus;
  lastVerifiedAt?: Date;
  score?: number;
}
