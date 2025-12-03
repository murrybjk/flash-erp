import { Controller } from '@nestjs/common';
import { BaseController } from '../../common/base/base.controller';
import { InventoryService } from './inventory.service';
import { Inventory } from '@prisma/client';
import { CreateInventoryDto } from './dto/create-inventory.dto';
import { UpdateInventoryDto } from './dto/update-inventory.dto';

@Controller('inventory')
export class InventoryController extends BaseController<Inventory, CreateInventoryDto, UpdateInventoryDto> {
    constructor(private readonly inventoryService: InventoryService) {
        super(inventoryService);
    }
}
