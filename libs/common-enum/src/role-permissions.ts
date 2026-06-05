import { AuthPermission } from './auth/auth.permissions';
import { UserRole } from './auth/sign-up.enum';
import { CrmPermission } from './crm/crm.permissions';
import { PaymentPermission } from './payment/payment.permissions';
import { ALL_PERMISSIONS, type Permission } from './permission';

export const ROLE_PERMISSIONS: Record<UserRole, Permission[]> = {
  [UserRole.ADMIN]: ALL_PERMISSIONS,

  [UserRole.MANAGER]: [
    AuthPermission.USERS_READ,
    AuthPermission.USERS_INVITE,
    AuthPermission.CUSTOMER_READ,

    CrmPermission.CONTACTS_READ,
    CrmPermission.CONTACTS_WRITE,
    CrmPermission.CONTACTS_DELETE,
    CrmPermission.COMPANIES_READ,
    CrmPermission.COMPANIES_WRITE,
    CrmPermission.COMPANIES_DELETE,
    CrmPermission.CONFIG_ENVIRONMENT_READ,
    CrmPermission.SUPPRESSION_LISTS_READ,
    CrmPermission.SUPPRESSION_LISTS_WRITE,
    CrmPermission.SUPPRESSION_LISTS_DELETE,
    CrmPermission.CUSTOM_FIELDS_READ,
    CrmPermission.CUSTOM_FIELDS_WRITE,
    CrmPermission.CUSTOM_FIELDS_DELETE,

    PaymentPermission.SUBSCRIPTION_READ,
    PaymentPermission.TIERS_READ,
  ],

  [UserRole.MEMBER]: [
    AuthPermission.USERS_READ,
    AuthPermission.CUSTOMER_READ,

    CrmPermission.CONTACTS_READ,
    CrmPermission.COMPANIES_READ,
    CrmPermission.CONFIG_ENVIRONMENT_READ,
    CrmPermission.SUPPRESSION_LISTS_READ,
    CrmPermission.CUSTOM_FIELDS_READ,

    PaymentPermission.SUBSCRIPTION_READ,
    PaymentPermission.TIERS_READ,
  ],

  [UserRole.BOT]: [
    CrmPermission.CONTACTS_READ,
    CrmPermission.CONTACTS_WRITE,
    CrmPermission.CONTACTS_DELETE,
    CrmPermission.COMPANIES_READ,
    CrmPermission.COMPANIES_WRITE,
    CrmPermission.COMPANIES_DELETE,
    CrmPermission.SUPPRESSION_LISTS_READ,
    CrmPermission.SUPPRESSION_LISTS_WRITE,
    CrmPermission.SUPPRESSION_LISTS_DELETE,
    CrmPermission.CUSTOM_FIELDS_READ,
  ],
};
