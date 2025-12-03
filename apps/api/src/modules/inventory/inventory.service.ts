import { Injectable } from '@nestjs/common';
import { BaseService } from '../../common/base/base.service';
import { Inventory } from '@prisma/client';
import { CreateInventoryDto } from './dto/create-inventory.dto';
import { UpdateInventoryDto } from './dto/update-inventory.dto';
import { PrismaService } from '../../prisma/prisma.service';

@Injectable()
export class InventoryService extends BaseService<Inventory, CreateInventoryDto, UpdateInventoryDto> {
    constructor(prisma: PrismaService) {
        super(prisma, 'inventory');
    }

    // Override create to update product stock
    async create(createDto: CreateInventoryDto): Promise<Inventory> {
        const transaction = await this.prisma.$transaction(async (prisma) => {
            const inventory = await prisma.inventory.create({
                data: createDto,
            });

            const adjustment = createDto.type === 'IN' ? createDto.quantity : -createDto.quantity;

            await prisma.product.update({
                where: { id: createDto.productId },
                data: {
                    stock: {
                        increment: adjustment,
                    },
                },
            });

            return inventory;
        });

        return transaction;
    }
}
