import { Body, Delete, Get, Param, Post, Put, Query } from '@nestjs/common';
import { BaseService } from './base.service';

export class BaseController<T, CreateDto, UpdateDto> {
    constructor(private readonly service: BaseService<T, CreateDto, UpdateDto>) { }

    @Post()
    create(@Body() createDto: CreateDto) {
        return this.service.create(createDto);
    }

    @Get()
    findAll(
        @Query('skip') skip?: string,
        @Query('take') take?: string,
        @Query('orderBy') orderBy?: string,
    ) {
        return this.service.findAll({
            skip: skip ? Number(skip) : undefined,
            take: take ? Number(take) : undefined,
            orderBy: orderBy ? JSON.parse(orderBy) : undefined,
        });
    }

    @Get(':id')
    findOne(@Param('id') id: string) {
        return this.service.findOne(id);
    }

    @Put(':id')
    update(@Param('id') id: string, @Body() updateDto: UpdateDto) {
        return this.service.update(id, updateDto);
    }

    @Delete(':id')
    remove(@Param('id') id: string) {
        return this.service.remove(id);
    }
}
