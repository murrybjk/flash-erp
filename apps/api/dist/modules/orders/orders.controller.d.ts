import { BaseController } from '../../common/base/base.controller';
import { OrdersService } from './orders.service';
import { Order } from '@prisma/client';
import { CreateOrderDto } from './dto/create-order.dto';
import { UpdateOrderDto } from './dto/update-order.dto';
export declare class OrdersController extends BaseController<Order, CreateOrderDto, UpdateOrderDto> {
    private readonly ordersService;
    constructor(ordersService: OrdersService);
}
