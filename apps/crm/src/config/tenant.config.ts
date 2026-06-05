import { registerAs } from '@nestjs/config';

export interface TenantConfig {
  header: string;
  poolMaxTenants: number;
  poolMinConnectionsPerTenant: number;
  poolMaxConnectionsPerTenant: number;
}

export default registerAs(
  'tenant',
  (): TenantConfig => ({
    header: process.env.TENANT_HEADER ?? 'x-tenant-id',
    poolMaxTenants: parseInt(process.env.TENANT_POOL_MAX_TENANTS ?? '200'),
    poolMinConnectionsPerTenant: parseInt(process.env.TENANT_POOL_MIN_CONNECTIONS ?? '2'),
    poolMaxConnectionsPerTenant: parseInt(process.env.TENANT_POOL_MAX_CONNECTIONS ?? '10'),
  }),
);
