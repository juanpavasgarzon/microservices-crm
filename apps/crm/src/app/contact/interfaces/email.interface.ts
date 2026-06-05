import { EmailType } from '@libs/common-enum';

export interface Email {
  address: string;
  type: EmailType;
  verified?: boolean;
}
