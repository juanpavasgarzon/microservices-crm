import { Injectable } from '@nestjs/common';
import { InjectDataSource } from '@nestjs/typeorm';
import { DataSource, IsNull } from 'typeorm';

import { CustomerContext, IUseCase } from '@libs/common-core';
import { DeleteInvitationDto } from '@libs/common-dto';
import { UserStatus } from '@libs/common-enum';
import { DefaultResponse } from '@libs/common-response';

import { Invitation } from '../../../database/entities/invitation.entity';
import { User } from '../../../database/entities/user.entity';
import { VerificationToken } from '../../../database/entities/verification-token.entity';
import { InvitationAlreadyAcceptedException } from '../../../exceptions/invitation-already-accepted.exception';
import { InvitationNotFoundException } from '../../../exceptions/invitation-not-found.exception';
import { UserNotPendingException } from '../../../exceptions/user-not-pending.exception';

@Injectable()
export class DeleteInvitationUseCase implements IUseCase<DeleteInvitationDto, DefaultResponse> {
  constructor(
    @InjectDataSource()
    private readonly dataSource: DataSource,
  ) {}

  async execute(dto: DeleteInvitationDto): Promise<DefaultResponse> {
    const customer = CustomerContext.get();
    if (!customer) {
      throw new InvitationNotFoundException();
    }

    const invitation = await this.dataSource.getRepository(Invitation).findOne({
      where: { id: dto.id, customerId: customer.id, acceptedAt: IsNull() },
    });
    if (!invitation) {
      throw new InvitationNotFoundException();
    }

    if (invitation.acceptedAt) {
      throw new InvitationAlreadyAcceptedException();
    }

    const user = await this.dataSource.getRepository(User).findOne({ where: { id: invitation.userId } });
    if (!user) {
      throw new InvitationNotFoundException();
    }

    if (user.status !== UserStatus.PENDING_CONFIRMATION) {
      throw new UserNotPendingException();
    }

    await this.dataSource.transaction(async (manager) => {
      await manager.delete(VerificationToken, { userId: invitation.userId });
      await manager.delete(Invitation, { id: invitation.id });
      await manager.delete(User, { id: invitation.userId });
    });

    return {
      success: true,
      message: 'Invitation deleted successfully',
    };
  }
}
