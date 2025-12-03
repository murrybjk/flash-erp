import { BaseController } from '../../common/base/base.controller';
import { VendorsService } from './vendors.service';
import { Vendor } from '@prisma/client';
import { CreateVendorDto } from './dto/create-vendor.dto';
import { UpdateVendorDto } from './dto/update-vendor.dto';
export declare class VendorsController extends BaseController<Vendor, CreateVendorDto, UpdateVendorDto> {
    private readonly vendorsService;
    constructor(vendorsService: VendorsService);
}
