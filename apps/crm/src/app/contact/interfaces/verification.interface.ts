import { VerificationStatus } from '@libs/common-enum';

export interface Verification {
  status: VerificationStatus;
  lastVerifiedAt?: Date;
}
