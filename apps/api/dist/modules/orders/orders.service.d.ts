import { BaseService } from '../../common/base/base.service';
import { Order } from '@prisma/client';
import { CreateOrderDto } from './dto/create-order.dto';
import { UpdateOrderDto } from './dto/update-order.dto';
import { PrismaService } from '../../prisma/prisma.service';
export declare class OrdersService extends BaseService<Order, CreateOrderDto, UpdateOrderDto> {
    constructor(prisma: PrismaService);
    create(createDto: CreateOrderDto): Promise<Order>;
    findAll(params: any): Promise<Order[]>;
}
