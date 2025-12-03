import { Controller } from '@nestjs/common';
import { BaseController } from '../../common/base/base.controller';
import { ProductsService } from './products.service';
import { Product } from '@prisma/client';
import { CreateProductDto } from './dto/create-product.dto';
import { UpdateProductDto } from './dto/update-product.dto';

@Controller('products')
export class ProductsController extends BaseController<Product, CreateProductDto, UpdateProductDto> {
    constructor(private readonly productsService: ProductsService) {
        super(productsService);
    }
}
