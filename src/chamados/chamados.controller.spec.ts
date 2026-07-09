import { Test, TestingModule } from '@nestjs/testing';
import { ChamadosController } from './chamados.controller';
import { ChamadosService } from './chamados.service';

describe('ChamadosController', () => {
  let controller: ChamadosController;

  const mockService = {
    create: jest.fn(),
    findAll: jest.fn(),
    findOne: jest.fn(),
    update: jest.fn(),
    updateStatus: jest.fn(),
    remove: jest.fn(),
    addComentario: jest.fn(),
    findComentarios: jest.fn(),
  };

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [ChamadosController],
      providers: [{ provide: ChamadosService, useValue: mockService }],
    }).compile();

    controller = module.get<ChamadosController>(ChamadosController);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });
});
