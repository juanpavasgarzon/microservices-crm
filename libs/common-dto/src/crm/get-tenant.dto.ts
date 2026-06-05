import { IsNotEmpty, IsUUID } from 'class-validator';

export class GetTenantDto {
  @IsUUID('all', { message: 'Must be a valid UUID' })
  @IsNotEmpty()
  customerId: string;
}
