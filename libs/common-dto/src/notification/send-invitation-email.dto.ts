import { IsEmail, IsNotEmpty, IsString } from 'class-validator';

export class SendInvitationEmailDto {
  @IsEmail()
  @IsNotEmpty()
  recipientEmail: string;

  @IsString()
  @IsNotEmpty()
  customerName: string;

  @IsString()
  @IsNotEmpty()
  role: string;

  @IsString()
  @IsNotEmpty()
  invitationLink: string;

  @IsString()
  @IsNotEmpty()
  invitationToken: string;
}
