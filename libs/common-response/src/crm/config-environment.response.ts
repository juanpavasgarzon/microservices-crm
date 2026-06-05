export interface ProvisionTenantResponse {
  success: boolean;
  tenantDatabase: string;
  message: string;
}

export interface TenantInfoResponse {
  customerId: string;
  tenantDatabase: string;
  isProvisioned: boolean;
}
