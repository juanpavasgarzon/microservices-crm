import { SocialProvider } from '@libs/common-enum';

export interface SocialProfile {
  provider: SocialProvider;
  url: string;
}
