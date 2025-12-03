import { IsString, IsNumber, IsEnum, Min } from 'class-validator';
import { InventoryType } from '@prisma/client';

export class CreateInventoryDto {
    @IsString()
    productId: string;

    @IsNumber()
    @Min(1)
    quantity: number;

    @IsEnum(InventoryType)
    type: InventoryType;
}
