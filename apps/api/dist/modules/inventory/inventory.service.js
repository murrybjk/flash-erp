"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.InventoryService = void 0;
const common_1 = require("@nestjs/common");
const base_service_1 = require("../../common/base/base.service");
const prisma_service_1 = require("../../prisma/prisma.service");
let InventoryService = class InventoryService extends base_service_1.BaseService {
    constructor(prisma) {
        super(prisma, 'inventory');
    }
    async create(createDto) {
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
};
exports.InventoryService = InventoryService;
exports.InventoryService = InventoryService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [prisma_service_1.PrismaService])
], InventoryService);
//# sourceMappingURL=inventory.service.js.map