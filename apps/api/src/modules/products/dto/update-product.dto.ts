import { PartialType } from '@nestjs/mapped-types'; // You might need to install this package
import { CreateProductDto } from './create-product.dto';

export class UpdateProductDto extends PartialType(CreateProductDto) { }
