import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { ChamadosService } from './chamados.service';
import { ChamadosController } from './chamados.controller';
import { Chamado } from './entities/chamado.entity';
import { Comentario } from './entities/comentario.entity';
import { CategoriasModule } from '../categorias/categorias.module';
import { LocaisModule } from '../locais/locais.module';

@Module({
  imports: [
    TypeOrmModule.forFeature([Chamado, Comentario]),
    CategoriasModule,
    LocaisModule,
  ],
  controllers: [ChamadosController],
  providers: [ChamadosService],
})
export class ChamadosModule {}
