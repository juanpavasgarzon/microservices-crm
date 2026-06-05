import { Injectable } from '@nestjs/common';

import { CorrelationContext, IUseCase, generateUuid } from '@libs/common-core';
import { CreateContactDto, ValidateTierLimitDto } from '@libs/common-dto';
import { TierLimitKey } from '@libs/common-enum';
import { ContactResponse } from '@libs/common-response';

import { CustomFieldService } from '../../custom-field/custom-field.service';
import { CompanyService } from '../../company/company.service';
import { SuppressionListService } from '../../suppression-list/suppression-list.service';
import { TenantConnection } from '../../../database/tenant-connection';
import { ContactEntity } from '../../../database/entities/contact.entity';
import { PaymentProxy } from '../../../proxies/payment.proxy';
import { ContactService } from '../contact.service';

@Injectable()
export class CreateContactUseCase implements IUseCase<CreateContactDto, ContactResponse> {
  constructor(
    private readonly tenantConnection: TenantConnection,
    private readonly customFieldService: CustomFieldService,
    private readonly companyService: CompanyService,
    private readonly suppressionListService: SuppressionListService,
    private readonly contactService: ContactService,
    private readonly paymentProxy: PaymentProxy,
  ) {}

  async execute(dto: CreateContactDto): Promise<ContactResponse> {
    const repo = await this.tenantConnection.getRepository(ContactEntity);

    const currentCount = await repo.count();
    await this.paymentProxy.request<ValidateTierLimitDto, void>('payment.validate-tier-limit', {
      limitKey: TierLimitKey.CONTACTS,
      currentUsage: currentCount,
    });

    const customFields = await this.customFieldService.validateForContact(dto.customFields);

    let currentEmployment = dto.currentEmployment ?? null;
    if (dto.company) {
      const companyId = await this.companyService.resolveOrCreate(dto.company);
      currentEmployment = {
        ...(dto.currentEmployment ?? {}),
        companyId,
      };
    }

    const contact = new ContactEntity();
    contact.id = generateUuid();
    contact.transactionId = CorrelationContext.getCorrelationId() ?? generateUuid();
    contact.contactId = dto.contactId;
    contact.blacklisted = false;
    contact.firstName = dto.firstName;
    contact.middleName = dto.middleName ?? null;
    contact.lastName = dto.lastName;
    contact.gender = dto.gender ?? null;
    contact.birthYear = dto.birthYear ?? null;
    contact.birthDate = null;
    contact.emails = dto.emails ?? [];
    contact.phones = dto.phones ?? [];
    contact.socialProfiles = dto.socialProfiles ?? [];
    contact.location = dto.location ?? null;
    contact.currentEmployment = currentEmployment;
    contact.assignedTo = dto.assignedTo ?? null;
    contact.summary = dto.summary ?? null;
    contact.insights = dto.insights ?? null;
    contact.verification = null;
    contact.customFields = customFields;

    const saved = await repo.save(contact);

    if (dto.suppressionList) {
      const listId = await this.suppressionListService.resolveOrCreate(dto.suppressionList);
      await this.suppressionListService.addContact(listId, saved.id);
    }

    return this.contactService.toResponse(saved);
  }
}
