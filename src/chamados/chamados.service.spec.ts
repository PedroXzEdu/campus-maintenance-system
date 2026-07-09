import { Test, TestingModule } from '@nestjs/testing';
import { getRepositoryToken } from '@nestjs/typeorm';
import { ConflictException, NotFoundException, BadRequestException } from '@nestjs/common';
import { ChamadosService } from './chamados.service';
import { Chamado } from './entities/chamado.entity';
import { Comentario } from './entities/comentario.entity';
import { Categoria } from '../categorias/entities/categoria.entity';
import { Local } from '../locais/entities/local.entity';
import { StatusChamado } from './enums/status-chamado.enum';

const mockRepo = {
  create: jest.fn(),
  save: jest.fn(),
  findOne: jest.fn(),
  createQueryBuilder: jest.fn(),
  remove: jest.fn(),
  find: jest.fn(),
};

describe('ChamadosService', () => {
  let service: ChamadosService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        ChamadosService,
        { provide: getRepositoryToken(Chamado), useValue: { ...mockRepo } },
        { provide: getRepositoryToken(Comentario), useValue: { ...mockRepo } },
        { provide: getRepositoryToken(Categoria), useValue: { ...mockRepo } },
        { provide: getRepositoryToken(Local), useValue: { ...mockRepo } },
      ],
    }).compile();

    service = module.get<ChamadosService>(ChamadosService);
    jest.clearAllMocks();
  });

  describe('create', () => {
    it('cria chamado quando categoria e local existem', async () => {
      mockRepo.findOne.mockResolvedValueOnce({ id: 'cat-1' }).mockResolvedValueOnce({ id: 'loc-1' });
      mockRepo.create.mockReturnValue({ id: 'ch-1', titulo: 'Teste' });
      mockRepo.save.mockResolvedValue({ id: 'ch-1', titulo: 'Teste' });

      const result = await service.create({
        titulo: 'Teste', descricao: 'Desc', categoriaId: 'cat-1',
        localId: 'loc-1', solicitanteId: 'user-1',
      });

      expect(result.id).toBe('ch-1');
    });

    it('lanca NotFoundException quando categoria nao existe', async () => {
      mockRepo.findOne.mockResolvedValueOnce(null);

      await expect(
        service.create({
          titulo: 'Teste', descricao: 'Desc', categoriaId: 'x',
          localId: 'loc-1', solicitanteId: 'user-1',
        }),
      ).rejects.toThrow(NotFoundException);
    });
  });

  describe('updateStatus', () => {
    it('ABERTO -> EM_ANALISE', async () => {
      mockRepo.findOne.mockResolvedValue({ id: '1', status: StatusChamado.ABERTO, tecnicoId: null });
      mockRepo.save.mockResolvedValue({ id: '1', status: StatusChamado.EM_ANALISE });

      const r = await service.updateStatus('1', { status: StatusChamado.EM_ANALISE });
      expect(r.status).toBe(StatusChamado.EM_ANALISE);
    });

    it('CONCLUIDO -> EM_ANALISE lanca ConflictException', async () => {
      mockRepo.findOne.mockResolvedValue({ id: '1', status: StatusChamado.CONCLUIDO, tecnicoId: null });

      await expect(
        service.updateStatus('1', { status: StatusChamado.EM_ANALISE }),
      ).rejects.toThrow(ConflictException);
    });

    it('EM_ANALISE -> EM_EXECUCAO sem tecnico lanca BadRequestException', async () => {
      mockRepo.findOne.mockResolvedValue({ id: '1', status: StatusChamado.EM_ANALISE, tecnicoId: null });

      await expect(
        service.updateStatus('1', { status: StatusChamado.EM_EXECUCAO }),
      ).rejects.toThrow(BadRequestException);
    });
  });

  describe('remove', () => {
    it('remove chamado com status ABERTO', async () => {
      mockRepo.findOne.mockResolvedValue({ id: '1', status: StatusChamado.ABERTO });
      mockRepo.remove.mockResolvedValue(undefined);

      await expect(service.remove('1')).resolves.toBeUndefined();
    });

    it('lanca ConflictException se status nao for ABERTO', async () => {
      mockRepo.findOne.mockResolvedValue({ id: '1', status: StatusChamado.EM_ANALISE });

      await expect(service.remove('1')).rejects.toThrow(ConflictException);
    });
  });
});
