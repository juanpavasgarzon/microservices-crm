import { PhoneType } from '@libs/common-enum';

export interface Phone {
  type: PhoneType;
  countryCode: string;
  number: string;
}
