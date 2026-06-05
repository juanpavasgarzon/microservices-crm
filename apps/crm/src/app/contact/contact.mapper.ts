import { ContactResponse } from '@libs/common-response';

import { ContactEntity } from '../../database/entities/contact.entity';

export function mapContactToResponse(entity: ContactEntity): ContactResponse {
  return {
    id: entity.id,
    transactionId: entity.transactionId,
    contactId: entity.contactId,
    blacklisted: entity.blacklisted,
    firstName: entity.firstName,
    middleName: entity.middleName ?? undefined,
    lastName: entity.lastName,
    gender: entity.gender ?? undefined,
    birthYear: entity.birthYear ?? undefined,
    birthDate: entity.birthDate ?? undefined,
    emails: entity.emails,
    phones: entity.phones,
    socialProfiles: entity.socialProfiles,
    location: entity.location ?? undefined,
    currentEmployment: entity.currentEmployment ?? undefined,
    assignedTo: entity.assignedTo ?? undefined,
    summary: entity.summary ?? undefined,
    insights: entity.insights ?? undefined,
    verification: entity.verification ?? undefined,
    customFields: [],
    createdAt: entity.createdAt,
    updatedAt: entity.updatedAt,
  };
}
