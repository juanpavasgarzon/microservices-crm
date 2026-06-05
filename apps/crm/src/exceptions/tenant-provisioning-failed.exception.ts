import { ServiceException, ServiceExceptionType } from '@libs/common-core';

export class TenantProvisioningFailedException extends ServiceException {
  constructor() {
    super({
      code: 'CRM_004',
      title: 'Tenant Provisioning Failed',
      subdomain: 'crm',
      description: 'Failed to provision the tenant database. Please retry.',
      httpCode: 500,
      type: ServiceExceptionType.INTERNAL,
    });
  }
}
