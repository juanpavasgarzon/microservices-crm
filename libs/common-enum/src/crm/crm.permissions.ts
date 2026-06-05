export enum CrmPermission {
  CONTACTS_READ = 'crm:contacts:read',
  CONTACTS_WRITE = 'crm:contacts:write',
  CONTACTS_DELETE = 'crm:contacts:delete',

  COMPANIES_READ = 'crm:companies:read',
  COMPANIES_WRITE = 'crm:companies:write',
  COMPANIES_DELETE = 'crm:companies:delete',

  CONFIG_ENVIRONMENT_READ = 'crm:config-environment:read',

  SUPPRESSION_LISTS_READ = 'crm:suppression-lists:read',
  SUPPRESSION_LISTS_WRITE = 'crm:suppression-lists:write',
  SUPPRESSION_LISTS_DELETE = 'crm:suppression-lists:delete',

  CUSTOM_FIELDS_READ = 'crm:custom-fields:read',
  CUSTOM_FIELDS_WRITE = 'crm:custom-fields:write',
  CUSTOM_FIELDS_DELETE = 'crm:custom-fields:delete',
}
