import { Body, Controller, Get, HttpCode, HttpStatus, Patch } from '@nestjs/common';
import { ApiBearerAuth, ApiBody, ApiResponse, ApiTags } from '@nestjs/swagger';

import { UpdateCustomerBodyDto } from '@libs/common-dto';
import { AuthPermission } from '@libs/common-enum';
import { CustomerResponse } from '@libs/common-response';

import { Permissions } from '../../../decorators/permissions.decorator';
import { AuthProxy } from '../auth.proxy';

@ApiBearerAuth()
@ApiTags('Auth')
@Controller('auth/customer')
export class CustomerController {
  constructor(private readonly authProxy: AuthProxy) {}

  @Get()
  @Permissions(AuthPermission.CUSTOMER_READ)
  @HttpCode(HttpStatus.OK)
  @ApiResponse({ status: HttpStatus.OK, type: CustomerResponse, description: 'Customer billing profile' })
  @ApiResponse({ status: HttpStatus.UNAUTHORIZED, description: 'Missing or invalid token' })
  @ApiResponse({ status: HttpStatus.NOT_FOUND, description: 'Customer not found' })
  get(): Promise<CustomerResponse> {
    return this.authProxy.request<void, CustomerResponse>('auth.customer.get');
  }

  @Patch()
  @Permissions(AuthPermission.CUSTOMER_WRITE)
  @HttpCode(HttpStatus.OK)
  @ApiBody({ type: UpdateCustomerBodyDto, description: 'Billing fields to update' })
  @ApiResponse({ status: HttpStatus.OK, type: CustomerResponse, description: 'Updated customer billing profile' })
  @ApiResponse({ status: HttpStatus.UNAUTHORIZED, description: 'Missing or invalid token' })
  @ApiResponse({ status: HttpStatus.FORBIDDEN, description: 'Admin role required' })
  @ApiResponse({ status: HttpStatus.NOT_FOUND, description: 'Customer not found' })
  update(@Body() dto: UpdateCustomerBodyDto): Promise<CustomerResponse> {
    return this.authProxy.request<UpdateCustomerBodyDto, CustomerResponse>('auth.customer.update', dto);
  }
}
