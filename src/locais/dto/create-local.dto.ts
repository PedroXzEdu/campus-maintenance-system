import { IsString, IsNotEmpty } from 'class-validator';

export class CreateLocalDto {
  @IsString()
  @IsNotEmpty()
  bloco: string;

  @IsString()
  @IsNotEmpty()
  sala: string;

  @IsString()
  @IsNotEmpty()
  campus: string;
}
