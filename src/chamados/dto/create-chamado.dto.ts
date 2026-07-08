import { IsString, IsNotEmpty, MaxLength, IsEnum, IsOptional, IsUUID } from 'class-validator';
import { PrioridadeChamado } from '../enums/prioridade-chamado.enum';

export class CreateChamadoDto {
  @IsString()
  @IsNotEmpty()
  @MaxLength(120)
  titulo: string;

  @IsString()
  @IsNotEmpty()
  descricao: string;

  @IsEnum(PrioridadeChamado)
  @IsOptional()
  prioridade?: PrioridadeChamado;

  @IsUUID()
  categoriaId: string;

  @IsUUID()
  localId: string;

  @IsUUID()
  solicitanteId: string;
}
