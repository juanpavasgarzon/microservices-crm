import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document } from 'mongoose';

import { NotificationStatus, NotificationType } from '@libs/common-enum';

export type NotificationDocument = NotificationEntity & Document;

@Schema({ collection: 'notifications', timestamps: { createdAt: 'created_at', updatedAt: 'updated_at' } })
export class NotificationEntity {
  @Prop({ required: true, enum: Object.values(NotificationType) })
  type: NotificationType;

  @Prop({ required: true })
  recipient: string;

  @Prop({ required: true })
  subject: string;

  @Prop({ type: Object, required: true })
  payload: Record<string, unknown>;

  @Prop({ required: true, enum: Object.values(NotificationStatus), default: NotificationStatus.PENDING })
  status: NotificationStatus;

  @Prop({ type: Date, default: null })
  sent_at: Date | null;

  created_at: Date;
  updated_at: Date;
}

export const NotificationSchema = SchemaFactory.createForClass(NotificationEntity);
