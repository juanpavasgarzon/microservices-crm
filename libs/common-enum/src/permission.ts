import { AuthPermission } from './auth/auth.permissions';
import { BackOfficePermission } from './back-office/back-office.permissions';
import { CrmPermission } from './crm/crm.permissions';
import { NotificationPermission } from './notification/notification.permissions';
import { PaymentPermission } from './payment/payment.permissions';

export type Permission =
  | AuthPermission
  | BackOfficePermission
  | CrmPermission
  | NotificationPermission
  | PaymentPermission;

export const ALL_PERMISSIONS: Permission[] = [
  ...Object.values(AuthPermission),
  ...Object.values(BackOfficePermission),
  ...Object.values(CrmPermission),
  ...Object.values(NotificationPermission),
  ...Object.values(PaymentPermission),
];
