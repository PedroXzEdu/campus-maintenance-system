import { Entity, PrimaryGeneratedColumn, Column, CreateDateColumn, ManyToOne, JoinColumn } from 'typeorm';
import { Chamado } from './chamado.entity';

@Entity('comentarios')
export class Comentario {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @ManyToOne(() => Chamado, (c) => c.comentarios, { onDelete: 'CASCADE' })
  @JoinColumn({ name: 'chamado_id' })
  chamado: Chamado;

  @Column({ name: 'chamado_id' })
  chamadoId: string;

  @Column({ name: 'usuario_id' })
  usuarioId: string;

  @Column({ type: 'text' })
  texto: string;

  @CreateDateColumn({ name: 'criado_em' })
  criadoEm: Date;
}
