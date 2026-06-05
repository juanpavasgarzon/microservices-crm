import { Injectable } from '@nestjs/common';
import { In } from 'typeorm';

import { ContactResponse } from '@libs/common-response';
import { CustomFieldEntityType } from '@libs/common-enum';

import { TenantConnection } from '../../database/tenant-connection';
import { ContactEntity } from '../../database/entities/contact.entity';
import { ContactNotFoundException } from '../../exceptions/contact-not-found.exception';
import { CustomFieldService } from '../custom-field/custom-field.service';
import { mapContactToResponse } from './contact.mapper';

@Injectable()
export class ContactService {
  constructor(
    private readonly tenantConnection: TenantConnection,
    private readonly customFieldService: CustomFieldService,
  ) {}

  async toResponse(entity: ContactEntity): Promise<ContactResponse> {
    const [response] = await this.toResponseBatch([entity]);
    return response;
  }

  async toResponseBatch(entities: ContactEntity[]): Promise<ContactResponse[]> {
    const baseResponses = entities.map(mapContactToResponse);
    const customFieldsBatch = await this.customFieldService.mapValuesBatchToResponse(
      entities.map((entity) => entity.customFields ?? {}),
      CustomFieldEntityType.CONTACT,
    );

    return baseResponses.map((response, index) => ({
      ...response,
      customFields: customFieldsBatch[index],
    }));
  }

  async assertExist(ids: string[]): Promise<void> {
    const repo = await this.tenantConnection.getRepository(ContactEntity);
    const uniqueIds = [...new Set(ids)];
    const count = await repo.count({ where: { id: In(uniqueIds) } });

    if (count !== uniqueIds.length) {
      throw new ContactNotFoundException();
    }
  }
}
