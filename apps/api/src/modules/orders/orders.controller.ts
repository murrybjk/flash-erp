import { Controller } from '@nestjs/common';
import { BaseController } from '../../common/base/base.controller';
import { OrdersService } from './orders.service';
import { Order } from '@prisma/client';
import { CreateOrderDto } from './dto/create-order.dto';
import { UpdateOrderDto } from './dto/update-order.dto';

@Controller('orders')
export class OrdersController extends BaseController<Order, CreateOrderDto, UpdateOrderDto> {
    constructor(private readonly ordersService: OrdersService) {
        super(ordersService);
    }
}
