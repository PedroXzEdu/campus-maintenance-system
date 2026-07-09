import { ConflictException, BadRequestException } from '@nestjs/common';
import { StatusChamado } from './enums/status-chamado.enum';
import { validarTransicao } from './chamado-state-machine';

describe('validarTransicao', () => {
  it('ABERTO -> EM_ANALISE', () => {
    expect(() => validarTransicao(StatusChamado.ABERTO, StatusChamado.EM_ANALISE)).not.toThrow();
  });

  it('ABERTO -> CANCELADO', () => {
    expect(() => validarTransicao(StatusChamado.ABERTO, StatusChamado.CANCELADO)).not.toThrow();
  });

  it('EM_ANALISE -> EM_EXECUCAO com tecnico', () => {
    expect(() =>
      validarTransicao(StatusChamado.EM_ANALISE, StatusChamado.EM_EXECUCAO, 'uuid-tecnico'),
    ).not.toThrow();
  });

  it('EM_EXECUCAO -> CONCLUIDO', () => {
    expect(() => validarTransicao(StatusChamado.EM_EXECUCAO, StatusChamado.CONCLUIDO)).not.toThrow();
  });

  it('EM_EXECUCAO -> EM_ANALISE', () => {
    expect(() => validarTransicao(StatusChamado.EM_EXECUCAO, StatusChamado.EM_ANALISE)).not.toThrow();
  });

  it('CONCLUIDO -> qualquer transicao deve falhar', () => {
    expect(() => validarTransicao(StatusChamado.CONCLUIDO, StatusChamado.EM_ANALISE)).toThrow(ConflictException);
  });

  it('CANCELADO -> qualquer transicao deve falhar', () => {
    expect(() => validarTransicao(StatusChamado.CANCELADO, StatusChamado.ABERTO)).toThrow(ConflictException);
  });

  it('ABERTO -> CONCLUIDO deve falhar', () => {
    expect(() => validarTransicao(StatusChamado.ABERTO, StatusChamado.CONCLUIDO)).toThrow(ConflictException);
  });

  it('EM_ANALISE -> EM_EXECUCAO sem tecnico deve falhar', () => {
    expect(() => validarTransicao(StatusChamado.EM_ANALISE, StatusChamado.EM_EXECUCAO)).toThrow(BadRequestException);
  });
});
