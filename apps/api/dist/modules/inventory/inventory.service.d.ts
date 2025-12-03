import { BaseService } from '../../common/base/base.service';
import { Inventory } from '@prisma/client';
import { CreateInventoryDto } from './dto/create-inventory.dto';
import { UpdateInventoryDto } from './dto/update-inventory.dto';
import { PrismaService } from '../../prisma/prisma.service';
export declare class InventoryService extends BaseService<Inventory, CreateInventoryDto, UpdateInventoryDto> {
    constructor(prisma: PrismaService);
    create(createDto: CreateInventoryDto): Promise<Inventory>;
}
