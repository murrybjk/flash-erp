import { Injectable } from '@nestjs/common';
import { BaseService } from '../../common/base/base.service';
import { Product } from '@prisma/client';
import { CreateProductDto } from './dto/create-product.dto';
import { UpdateProductDto } from './dto/update-product.dto';
import { PrismaService } from '../../prisma/prisma.service';

@Injectable()
export class ProductsService extends BaseService<Product, CreateProductDto, UpdateProductDto> {
    constructor(prisma: PrismaService) {
        super(prisma, 'product');
    }
}
