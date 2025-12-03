import { Injectable } from '@nestjs/common';
import { BaseService } from '../../common/base/base.service';
import { Order } from '@prisma/client';
import { CreateOrderDto } from './dto/create-order.dto';
import { UpdateOrderDto } from './dto/update-order.dto';
import { PrismaService } from '../../prisma/prisma.service';

@Injectable()
export class OrdersService extends BaseService<Order, CreateOrderDto, UpdateOrderDto> {
    constructor(prisma: PrismaService) {
        super(prisma, 'order');
    }

    // Override create to handle nested items
    async create(createDto: CreateOrderDto): Promise<Order> {
        const { items, ...orderData } = createDto;
        return this.prisma.order.create({
            data: {
                ...orderData,
                items: {
                    create: items,
                },
            },
            include: {
                items: true,
            },
        });
    }

    // Override findAll to include items
    async findAll(params: any): Promise<Order[]> {
        return super.findAll({
            ...params,
            include: {
                items: true,
            },
        });
    }
}
