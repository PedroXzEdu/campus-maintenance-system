import { Controller, Get, Post, Body, Patch, Param, Delete, Query, ParseUUIDPipe } from '@nestjs/common';
import { ApiTags, ApiOperation, ApiResponse } from '@nestjs/swagger';
import { ChamadosService } from './chamados.service';
import { CreateChamadoDto } from './dto/create-chamado.dto';
import { UpdateChamadoDto } from './dto/update-chamado.dto';
import { UpdateStatusChamadoDto } from './dto/update-status-chamado.dto';
import { FiltroChamadoDto } from './dto/filtro-chamado.dto';
import { CreateComentarioDto } from './dto/create-comentario.dto';
import { Chamado } from './entities/chamado.entity';
import { Comentario } from './entities/comentario.entity';

@ApiTags('Chamados')
@Controller('chamados')
export class ChamadosController {
  constructor(private readonly service: ChamadosService) {}

  @Post()
  @ApiOperation({ summary: 'Criar chamado' })
  @ApiResponse({ status: 201, type: Chamado })
  create(@Body() dto: CreateChamadoDto) {
    return this.service.create(dto);
  }

  @Get()
  @ApiOperation({ summary: 'Listar chamados' })
  @ApiResponse({ status: 200 })
  findAll(@Query() filtro: FiltroChamadoDto) {
    return this.service.findAll(filtro);
  }

  @Get(':id')
  @ApiOperation({ summary: 'Buscar chamado por ID' })
  @ApiResponse({ status: 200, type: Chamado })
  findOne(@Param('id', ParseUUIDPipe) id: string) {
    return this.service.findOne(id);
  }

  @Patch(':id')
  @ApiOperation({ summary: 'Atualizar chamado' })
  @ApiResponse({ status: 200, type: Chamado })
  update(@Param('id', ParseUUIDPipe) id: string, @Body() dto: UpdateChamadoDto) {
    return this.service.update(id, dto);
  }

  @Patch(':id/status')
  @ApiOperation({ summary: 'Atualizar status do chamado' })
  @ApiResponse({ status: 200, type: Chamado })
  updateStatus(@Param('id', ParseUUIDPipe) id: string, @Body() dto: UpdateStatusChamadoDto) {
    return this.service.updateStatus(id, dto);
  }

  @Delete(':id')
  @ApiOperation({ summary: 'Remover chamado' })
  @ApiResponse({ status: 204 })
  async remove(@Param('id', ParseUUIDPipe) id: string) {
    await this.service.remove(id);
  }

  @Post(':id/comentarios')
  @ApiOperation({ summary: 'Adicionar comentario' })
  @ApiResponse({ status: 201, type: Comentario })
  addComentario(@Param('id', ParseUUIDPipe) id: string, @Body() dto: CreateComentarioDto) {
    return this.service.addComentario(id, dto);
  }

  @Get(':id/comentarios')
  @ApiOperation({ summary: 'Listar comentarios' })
  @ApiResponse({ status: 200, type: [Comentario] })
  findComentarios(@Param('id', ParseUUIDPipe) id: string) {
    return this.service.findComentarios(id);
  }
}
