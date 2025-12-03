import { Module } from '@nestjs/common';
import { PrismaModule } from './prisma/prisma.module';
import { ProductsModule } from './modules/products/products.module';
import { VendorsModule } from './modules/vendors/vendors.module';
import { InventoryModule } from './modules/inventory/inventory.module';
import { OrdersModule } from './modules/orders/orders.module';

@Module({
    imports: [
        PrismaModule,
        ProductsModule,
        VendorsModule,
        InventoryModule,
        OrdersModule,
    ],
    controllers: [],
    providers: [],
})
export class AppModule { }
