import { BaseController } from '../../common/base/base.controller';
import { ProductsService } from './products.service';
import { Product } from '@prisma/client';
import { CreateProductDto } from './dto/create-product.dto';
import { UpdateProductDto } from './dto/update-product.dto';
export declare class ProductsController extends BaseController<Product, CreateProductDto, UpdateProductDto> {
    private readonly productsService;
    constructor(productsService: ProductsService);
}
