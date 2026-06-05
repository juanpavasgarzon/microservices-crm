import { IdentifierType } from '@libs/common-enum';

export interface Identifier {
  type: IdentifierType;
  number: string;
}

export interface CustomerLocation {
  streetAddress?: string;
  streetAddress2?: string;
  city?: string;
  state?: string;
  country?: string;
  zipCode?: string;
  geo?: string;
}
