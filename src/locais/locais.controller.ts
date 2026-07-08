import { Controller, Get, Post, Body, Patch, Param, Delete, ParseUUIDPipe } from '@nestjs/common';
import { ApiTags, ApiOperation, ApiResponse } from '@nestjs/swagger';
import { LocaisService } from './locais.service';
import { CreateLocalDto } from './dto/create-local.dto';
import { UpdateLocalDto } from './dto/update-local.dto';
import { Local } from './entities/local.entity';

@ApiTags('Locais')
@Controller('locais')
export class LocaisController {
  constructor(private readonly service: LocaisService) {}

  @Post()
  @ApiOperation({ summary: 'Criar local' })
  @ApiResponse({ status: 201, type: Local })
  create(@Body() dto: CreateLocalDto) {
    return this.service.create(dto);
  }

  @Get()
  @ApiOperation({ summary: 'Listar locais' })
  @ApiResponse({ status: 200, type: [Local] })
  findAll() {
    return this.service.findAll();
  }

  @Get(':id')
  @ApiOperation({ summary: 'Buscar local por ID' })
  @ApiResponse({ status: 200, type: Local })
  findOne(@Param('id', ParseUUIDPipe) id: string) {
    return this.service.findOne(id);
  }

  @Patch(':id')
  @ApiOperation({ summary: 'Atualizar local' })
  @ApiResponse({ status: 200, type: Local })
  update(@Param('id', ParseUUIDPipe) id: string, @Body() dto: UpdateLocalDto) {
    return this.service.update(id, dto);
  }

  @Delete(':id')
  @ApiOperation({ summary: 'Remover local' })
  @ApiResponse({ status: 204 })
  async remove(@Param('id', ParseUUIDPipe) id: string) {
    await this.service.remove(id);
  }
}
