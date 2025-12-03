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
exports.BaseService = void 0;
const common_1 = require("@nestjs/common");
const prisma_service_1 = require("../../prisma/prisma.service");
let BaseService = class BaseService {
    constructor(prisma, modelName) {
        this.prisma = prisma;
        this.modelName = modelName;
    }
    async create(createDto) {
        return this.prisma[this.modelName].create({
            data: createDto,
        });
    }
    async findAll(params) {
        const { skip, take, cursor, where, orderBy } = params;
        return this.prisma[this.modelName].findMany({
            skip,
            take,
            cursor,
            where,
            orderBy,
        });
    }
    async findOne(id) {
        const item = await this.prisma[this.modelName].findUnique({
            where: { id },
        });
        if (!item) {
            throw new common_1.NotFoundException(`${this.modelName} with ID ${id} not found`);
        }
        return item;
    }
    async update(id, updateDto) {
        try {
            return await this.prisma[this.modelName].update({
                where: { id },
                data: updateDto,
            });
        }
        catch (error) {
            throw new common_1.NotFoundException(`${this.modelName} with ID ${id} not found`);
        }
    }
    async remove(id) {
        try {
            return await this.prisma[this.modelName].delete({
                where: { id },
            });
        }
        catch (error) {
            throw new common_1.NotFoundException(`${this.modelName} with ID ${id} not found`);
        }
    }
};
exports.BaseService = BaseService;
exports.BaseService = BaseService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [prisma_service_1.PrismaService, String])
], BaseService);
//# sourceMappingURL=base.service.js.map