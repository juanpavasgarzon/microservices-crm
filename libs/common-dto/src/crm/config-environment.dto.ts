import { IsNotEmpty, IsUUID } from 'class-validator';

export class ProvisionTenantDto {
  @IsUUID('all', { message: 'Must be a valid UUID' })
  @IsNotEmpty()
  customerId: string;
}
