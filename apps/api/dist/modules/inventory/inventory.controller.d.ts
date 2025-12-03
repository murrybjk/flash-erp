import { BaseController } from '../../common/base/base.controller';
import { InventoryService } from './inventory.service';
import { Inventory } from '@prisma/client';
import { CreateInventoryDto } from './dto/create-inventory.dto';
import { UpdateInventoryDto } from './dto/update-inventory.dto';
export declare class InventoryController extends BaseController<Inventory, CreateInventoryDto, UpdateInventoryDto> {
    private readonly inventoryService;
    constructor(inventoryService: InventoryService);
}
