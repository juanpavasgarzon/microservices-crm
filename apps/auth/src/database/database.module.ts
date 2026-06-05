import { Global, Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';

import databaseConfig, { DatabaseConfig } from '../config/database.config';
import { ApiKey } from './entities/api-key.entity';
import { Customer } from './entities/customer.entity';
import { Invitation } from './entities/invitation.entity';
import { User } from './entities/user.entity';
import { VerificationToken } from './entities/verification-token.entity';

@Global()
@Module({
  imports: [
    TypeOrmModule.forRootAsync({
      inject: [databaseConfig.KEY],
      useFactory: (config: DatabaseConfig) => ({
        type: 'postgres',
        host: config.host,
        port: config.port,
        username: config.username,
        password: config.password,
        database: config.name,
        autoLoadEntities: true,
        synchronize: false,
        logging: false,
        extra: {
          min: config.poolMin,
          max: config.poolMax,
          idleTimeoutMillis: 30000,
          connectionTimeoutMillis: 5000,
        },
      }),
    }),
    TypeOrmModule.forFeature([Customer, User, VerificationToken, Invitation, ApiKey]),
  ],
  exports: [TypeOrmModule],
})
export class DatabaseModule {}
