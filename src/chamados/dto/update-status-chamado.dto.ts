import { IsEnum, IsUUID, IsOptional } from 'class-validator';
import { StatusChamado } from '../enums/status-chamado.enum';

export class UpdateStatusChamadoDto {
  @IsEnum(StatusChamado)
  status: StatusChamado;

  @IsUUID()
  @IsOptional()
  tecnicoId?: string;
}
