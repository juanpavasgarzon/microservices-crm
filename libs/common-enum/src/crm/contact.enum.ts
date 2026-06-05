export enum VerificationStatus {
  RESERVED = 'RESERVED',
  ERROR = 'ERROR',
  VALID = 'VALID',
  INVALID_EMAIL = 'INVALID_EMAIL',
  UNKNOWN = 'UNKNOWN',
  UNVERIFIABLE = 'UNVERIFIABLE',
}

export enum EmailType {
  WORK = 'work',
  PERSONAL = 'personal',
}

export enum PhoneType {
  MOBILE = 'mobile',
  HOME = 'home',
  WORK = 'work',
}

export enum SocialProvider {
  LINKEDIN = 'linkedin',
  FACEBOOK = 'facebook',
  TWITTER = 'twitter',
}
