import { Controller } from '@nestjs/common';
import { BaseController } from '../../common/base/base.controller';
import { VendorsService } from './vendors.service';
import { Vendor } from '@prisma/client';
import { CreateVendorDto } from './dto/create-vendor.dto';
import { UpdateVendorDto } from './dto/update-vendor.dto';

@Controller('vendors')
export class VendorsController extends BaseController<Vendor, CreateVendorDto, UpdateVendorDto> {
    constructor(private readonly vendorsService: VendorsService) {
        super(vendorsService);
    }
}
