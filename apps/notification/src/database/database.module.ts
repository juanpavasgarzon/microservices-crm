import { Global, Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';

import databaseConfig, { DatabaseConfig } from '../config/database.config';
import { NotificationEntity, NotificationSchema } from './schemas/notification.schema';

@Global()
@Module({
  imports: [
    MongooseModule.forRootAsync({
      inject: [databaseConfig.KEY],
      useFactory: (config: DatabaseConfig) => ({
        uri: config.uri,
      }),
    }),
    MongooseModule.forFeature([{ name: NotificationEntity.name, schema: NotificationSchema }]),
  ],
  exports: [MongooseModule],
})
export class DatabaseModule {}
