import { Injectable } from '@nestjs/common';
import { BaseService } from '../../common/base/base.service';
import { Vendor } from '@prisma/client';
import { CreateVendorDto } from './dto/create-vendor.dto';
import { UpdateVendorDto } from './dto/update-vendor.dto';
import { PrismaService } from '../../prisma/prisma.service';

@Injectable()
export class VendorsService extends BaseService<Vendor, CreateVendorDto, UpdateVendorDto> {
    constructor(prisma: PrismaService) {
        super(prisma, 'vendor');
    }
}
