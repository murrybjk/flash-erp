import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../../prisma/prisma.service';

@Injectable()
export abstract class BaseService<T, CreateDto, UpdateDto> {
    constructor(
        protected readonly prisma: PrismaService,
        protected readonly modelName: string,
    ) { }

    async create(createDto: CreateDto): Promise<T> {
        return (this.prisma as any)[this.modelName].create({
            data: createDto,
        });
    }

    async findAll(params: {
        skip?: number;
        take?: number;
        cursor?: any;
        where?: any;
        orderBy?: any;
    }): Promise<T[]> {
        const { skip, take, cursor, where, orderBy } = params;
        return (this.prisma as any)[this.modelName].findMany({
            skip,
            take,
            cursor,
            where,
            orderBy,
        });
    }

    async findOne(id: string): Promise<T> {
        const item = await (this.prisma as any)[this.modelName].findUnique({
            where: { id },
        });
        if (!item) {
            throw new NotFoundException(`${this.modelName} with ID ${id} not found`);
        }
        return item;
    }

    async update(id: string, updateDto: UpdateDto): Promise<T> {
        try {
            return await (this.prisma as any)[this.modelName].update({
                where: { id },
                data: updateDto,
            });
        } catch (error) {
            throw new NotFoundException(`${this.modelName} with ID ${id} not found`);
        }
    }

    async remove(id: string): Promise<T> {
        try {
            return await (this.prisma as any)[this.modelName].delete({
                where: { id },
            });
        } catch (error) {
            throw new NotFoundException(`${this.modelName} with ID ${id} not found`);
        }
    }
}
