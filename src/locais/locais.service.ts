import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Local } from './entities/local.entity';
import { CreateLocalDto } from './dto/create-local.dto';
import { UpdateLocalDto } from './dto/update-local.dto';

@Injectable()
export class LocaisService {
  constructor(
    @InjectRepository(Local)
    private readonly repo: Repository<Local>,
  ) {}

  create(dto: CreateLocalDto): Promise<Local> {
    const entity = this.repo.create(dto);
    return this.repo.save(entity);
  }

  findAll(): Promise<Local[]> {
    return this.repo.find();
  }

  async findOne(id: string): Promise<Local> {
    const entity = await this.repo.findOne({ where: { id } });
    if (!entity) throw new NotFoundException(`Local ${id} não encontrado`);
    return entity;
  }

  async update(id: string, dto: UpdateLocalDto): Promise<Local> {
    const entity = await this.findOne(id);
    Object.assign(entity, dto);
    return this.repo.save(entity);
  }

  async remove(id: string): Promise<void> {
    const entity = await this.findOne(id);
    await this.repo.remove(entity);
  }
}
