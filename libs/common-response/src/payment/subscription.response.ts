export interface TierLimitResponse {
  key: string;
  value: string;
}

export interface TierResponse {
  tierId: string;
  name: string;
  description: string;
  isDefault: boolean;
  limits: TierLimitResponse[];
}

export interface SubscriptionResponse {
  subscriptionId: string;
  customerId: string;
  tierId: string;
  tierName: string;
  status: string;
  startedAt: Date;
  endsAt: Date | null;
  tierLimits: TierLimitResponse[];
}
