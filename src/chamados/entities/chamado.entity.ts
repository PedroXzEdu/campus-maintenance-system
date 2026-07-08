import {
  Entity, PrimaryGeneratedColumn, Column,
  CreateDateColumn, UpdateDateColumn,
  ManyToOne, JoinColumn, OneToMany,
} from 'typeorm';
import { StatusChamado } from '../enums/status-chamado.enum';
import { PrioridadeChamado } from '../enums/prioridade-chamado.enum';
import { Categoria } from '../../categorias/entities/categoria.entity';
import { Local } from '../../locais/entities/local.entity';
import { Comentario } from './comentario.entity';

@Entity('chamados')
export class Chamado {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column({ length: 120 })
  titulo: string;

  @Column({ type: 'text' })
  descricao: string;

  @Column({ type: 'enum', enum: StatusChamado, default: StatusChamado.ABERTO })
  status: StatusChamado;

  @Column({ type: 'enum', enum: PrioridadeChamado, default: PrioridadeChamado.MEDIA })
  prioridade: PrioridadeChamado;

  @Column({ name: 'solicitante_id' })
  solicitanteId: string;

  @Column({ name: 'tecnico_id', nullable: true })
  tecnicoId: string | null;

  @ManyToOne(() => Categoria, { eager: true })
  @JoinColumn({ name: 'categoria_id' })
  categoria: Categoria;

  @Column({ name: 'categoria_id' })
  categoriaId: string;

  @ManyToOne(() => Local, { eager: true })
  @JoinColumn({ name: 'local_id' })
  local: Local;

  @Column({ name: 'local_id' })
  localId: string;

  @OneToMany(() => Comentario, (c) => c.chamado)
  comentarios: Comentario[];

  @CreateDateColumn({ name: 'criado_em' })
  criadoEm: Date;

  @UpdateDateColumn({ name: 'atualizado_em' })
  atualizadoEm: Date;
}
