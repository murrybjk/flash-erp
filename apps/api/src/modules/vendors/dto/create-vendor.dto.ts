import { IsString, IsOptional, IsEmail, IsPhoneNumber } from 'class-validator';

export class CreateVendorDto {
    @IsString()
    name: string;

    @IsOptional()
    @IsEmail()
    email?: string;

    @IsOptional()
    @IsPhoneNumber()
    phone?: string;
}
