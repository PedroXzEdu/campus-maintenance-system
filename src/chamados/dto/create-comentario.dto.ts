import { IsString, IsNotEmpty, IsUUID } from 'class-validator';

export class CreateComentarioDto {
  @IsString()
  @IsNotEmpty()
  texto: string;

  @IsUUID()
  usuarioId: string;
}
