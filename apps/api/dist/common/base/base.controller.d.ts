import { BaseService } from './base.service';
export declare class BaseController<T, CreateDto, UpdateDto> {
    private readonly service;
    constructor(service: BaseService<T, CreateDto, UpdateDto>);
    create(createDto: CreateDto): Promise<T>;
    findAll(skip?: string, take?: string, orderBy?: string): Promise<T[]>;
    findOne(id: string): Promise<T>;
    update(id: string, updateDto: UpdateDto): Promise<T>;
    remove(id: string): Promise<T>;
}
