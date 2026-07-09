import { Injectable, NotFoundException, ConflictException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Chamado } from './entities/chamado.entity';
import { Comentario } from './entities/comentario.entity';
import { Categoria } from '../categorias/entities/categoria.entity';
import { Local } from '../locais/entities/local.entity';
import { CreateChamadoDto } from './dto/create-chamado.dto';
import { UpdateChamadoDto } from './dto/update-chamado.dto';
import { UpdateStatusChamadoDto } from './dto/update-status-chamado.dto';
import { FiltroChamadoDto } from './dto/filtro-chamado.dto';
import { CreateComentarioDto } from './dto/create-comentario.dto';
import { StatusChamado } from './enums/status-chamado.enum';
import { validarTransicao } from './chamado-state-machine';

@Injectable()
export class ChamadosService {
  constructor(
    @InjectRepository(Chamado)
    private readonly chamadoRepo: Repository<Chamado>,
    @InjectRepository(Comentario)
    private readonly comentarioRepo: Repository<Comentario>,
    @InjectRepository(Categoria)
    private readonly categoriaRepo: Repository<Categoria>,
    @InjectRepository(Local)
    private readonly localRepo: Repository<Local>,
  ) {}

  async create(dto: CreateChamadoDto): Promise<Chamado> {
    const categoria = await this.categoriaRepo.findOne({ where: { id: dto.categoriaId } });
    if (!categoria) {
      throw new NotFoundException(`Categoria ${dto.categoriaId} nao encontrada`);
    }

    const local = await this.localRepo.findOne({ where: { id: dto.localId } });
    if (!local) {
      throw new NotFoundException(`Local ${dto.localId} nao encontrado`);
    }

    const chamado = this.chamadoRepo.create({
      ...dto,
      categoria,
      local,
      status: StatusChamado.ABERTO,
    });

    return this.chamadoRepo.save(chamado);
  }

  async findAll(filtro: FiltroChamadoDto) {
    const { status, categoriaId, tecnicoId, page = 1, limit = 10 } = filtro;

    const query = this.chamadoRepo
      .createQueryBuilder('c')
      .leftJoinAndSelect('c.categoria', 'categoria')
      .leftJoinAndSelect('c.local', 'local');

    if (status) query.andWhere('c.status = :status', { status });
    if (categoriaId) query.andWhere('c.categoriaId = :categoriaId', { categoriaId });
    if (tecnicoId) query.andWhere('c.tecnicoId = :tecnicoId', { tecnicoId });

    const skip = (page - 1) * limit;
    query.skip(skip).take(limit);

    const [data, total] = await query.getManyAndCount();
    return { data, total, page, limit };
  }

  async findOne(id: string): Promise<Chamado> {
    const chamado = await this.chamadoRepo.findOne({
      where: { id },
      relations: { categoria: true, local: true, comentarios: true },
    });
    if (!chamado) throw new NotFoundException(`Chamado ${id} nao encontrado`);
    return chamado;
  }

  async update(id: string, dto: UpdateChamadoDto): Promise<Chamado> {
    const chamado = await this.findOne(id);

    if (dto.categoriaId !== undefined) {
      const categoria = await this.categoriaRepo.findOne({ where: { id: dto.categoriaId } });
      if (!categoria) throw new NotFoundException(`Categoria ${dto.categoriaId} nao encontrada`);
      chamado.categoria = categoria;
    }

    if (dto.localId !== undefined) {
      const local = await this.localRepo.findOne({ where: { id: dto.localId } });
      if (!local) throw new NotFoundException(`Local ${dto.localId} nao encontrado`);
      chamado.local = local;
    }

    Object.assign(chamado, dto);
    return this.chamadoRepo.save(chamado);
  }

  async updateStatus(id: string, dto: UpdateStatusChamadoDto): Promise<Chamado> {
    const chamado = await this.findOne(id);
    const tecnicoId = dto.tecnicoId ?? chamado.tecnicoId ?? undefined;

    validarTransicao(chamado.status, dto.status, tecnicoId);

    chamado.status = dto.status;
    if (dto.tecnicoId) chamado.tecnicoId = dto.tecnicoId;

    return this.chamadoRepo.save(chamado);
  }

  async remove(id: string): Promise<void> {
    const chamado = await this.findOne(id);

    if (chamado.status !== StatusChamado.ABERTO) {
      throw new ConflictException(
        'So e possivel remover chamados com status ABERTO. Utilize cancelamento para encerrar.',
      );
    }

    await this.chamadoRepo.remove(chamado);
  }

  async addComentario(chamadoId: string, dto: CreateComentarioDto): Promise<Comentario> {
    const chamado = await this.findOne(chamadoId);
    const comentario = this.comentarioRepo.create({ ...dto, chamado });
    return this.comentarioRepo.save(comentario);
  }

  async findComentarios(chamadoId: string): Promise<Comentario[]> {
    await this.findOne(chamadoId);
    return this.comentarioRepo.find({
      where: { chamadoId },
      order: { criadoEm: 'ASC' },
    });
  }
}
