import { ConflictException, BadRequestException } from '@nestjs/common';
import { StatusChamado } from './enums/status-chamado.enum';

const transicoes: Record<StatusChamado, StatusChamado[]> = {
  [StatusChamado.ABERTO]: [StatusChamado.EM_ANALISE, StatusChamado.CANCELADO],
  [StatusChamado.EM_ANALISE]: [StatusChamado.EM_EXECUCAO, StatusChamado.CANCELADO],
  [StatusChamado.EM_EXECUCAO]: [StatusChamado.CONCLUIDO, StatusChamado.EM_ANALISE],
  [StatusChamado.CONCLUIDO]: [],
  [StatusChamado.CANCELADO]: [],
};

export function validarTransicao(
  atual: StatusChamado,
  proximo: StatusChamado,
  tecnicoId?: string,
): void {
  const permitidas = transicoes[atual];

  if (!permitidas.includes(proximo)) {
    throw new ConflictException(
      `Nao e possivel mudar de ${atual} para ${proximo}.`,
    );
  }

  if (proximo === StatusChamado.EM_EXECUCAO && !tecnicoId) {
    throw new BadRequestException(
      'E necessario atribuir um tecnico antes de iniciar a execucao.',
    );
  }
}
