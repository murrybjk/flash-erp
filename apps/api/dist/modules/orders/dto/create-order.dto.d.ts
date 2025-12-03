import { OrderStatus } from '@prisma/client';
declare class CreateOrderItemDto {
    productId: string;
    quantity: number;
    price: number;
}
export declare class CreateOrderDto {
    orderNumber: string;
    status: OrderStatus;
    total: number;
    items: CreateOrderItemDto[];
}
export {};
