import { ServiceException, ServiceExceptionType } from '@libs/common-core';

export class TenantProvisioningInProgressException extends ServiceException {
  constructor() {
    super({
      code: 'CRM_006',
      title: 'Tenant Provisioning In Progress',
      subdomain: 'crm',
      description: 'Tenant provisioning is already in progress. Please retry in a moment.',
      httpCode: 409,
      type: ServiceExceptionType.CONFLICT,
    });
  }
}
