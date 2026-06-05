import { Injectable } from '@nestjs/common';

import { IUseCase } from '@libs/common-core';
import { UpdateContactDto } from '@libs/common-dto';
import { ContactResponse } from '@libs/common-response';

import { CustomFieldService } from '../../custom-field/custom-field.service';
import { CompanyService } from '../../company/company.service';
import { SuppressionListService } from '../../suppression-list/suppression-list.service';
import { TenantConnection } from '../../../database/tenant-connection';
import { ContactEntity } from '../../../database/entities/contact.entity';
import { ContactNotFoundException } from '../../../exceptions/contact-not-found.exception';
import { ContactService } from '../contact.service';

@Injectable()
export class UpdateContactUseCase implements IUseCase<UpdateContactDto, ContactResponse> {
  constructor(
    private readonly tenantConnection: TenantConnection,
    private readonly customFieldService: CustomFieldService,
    private readonly companyService: CompanyService,
    private readonly suppressionListService: SuppressionListService,
    private readonly contactService: ContactService,
  ) {}

  async execute(dto: UpdateContactDto): Promise<ContactResponse> {
    const repo = await this.tenantConnection.getRepository(ContactEntity);

    const existing = await repo.findOne({ where: { id: dto.id } });
    if (!existing) {
      throw new ContactNotFoundException();
    }

    const updatePayload: Partial<ContactEntity> = {};

    if (dto.firstName !== undefined) {
      updatePayload.firstName = dto.firstName;
    }

    if (dto.middleName !== undefined) {
      updatePayload.middleName = dto.middleName;
    }

    if (dto.lastName !== undefined) {
      updatePayload.lastName = dto.lastName;
    }

    if (dto.gender !== undefined) {
      updatePayload.gender = dto.gender;
    }

    if (dto.birthYear !== undefined) {
      updatePayload.birthYear = dto.birthYear;
    }

    if (dto.blacklisted !== undefined) {
      updatePayload.blacklisted = dto.blacklisted;
    }

    if (dto.emails !== undefined) {
      updatePayload.emails = dto.emails;
    }

    if (dto.phones !== undefined) {
      updatePayload.phones = dto.phones;
    }

    if (dto.socialProfiles !== undefined) {
      updatePayload.socialProfiles = dto.socialProfiles;
    }

    if (dto.location !== undefined) {
      updatePayload.location = dto.location;
    }

    if (dto.assignedTo !== undefined) {
      updatePayload.assignedTo = dto.assignedTo;
    }

    if (dto.summary !== undefined) {
      updatePayload.summary = dto.summary;
    }

    if (dto.insights !== undefined) {
      updatePayload.insights = dto.insights;
    }

    if (dto.customFields !== undefined) {
      updatePayload.customFields = await this.customFieldService.validateForContact(dto.customFields, existing.customFields);
    }

    if (dto.company) {
      const companyId = await this.companyService.resolveOrCreate(dto.company);
      updatePayload.currentEmployment = {
        ...(dto.currentEmployment ?? existing.currentEmployment ?? {}),
        companyId,
      };
    } else if (dto.currentEmployment !== undefined) {
      updatePayload.currentEmployment = dto.currentEmployment;
    }

    await repo.update({ id: dto.id }, updatePayload);

    if (dto.suppressionList) {
      const listId = await this.suppressionListService.resolveOrCreate(dto.suppressionList);
      await this.suppressionListService.addContact(listId, dto.id);
    }

    const updated = await repo.findOne({ where: { id: dto.id } });
    if (!updated) {
      throw new ContactNotFoundException();
    }

    return this.contactService.toResponse(updated);
  }
}
