import { InventoryType } from '@prisma/client';
export declare class CreateInventoryDto {
    productId: string;
    quantity: number;
    type: InventoryType;
}
