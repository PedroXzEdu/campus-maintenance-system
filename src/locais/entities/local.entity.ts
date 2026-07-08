import { Entity, PrimaryGeneratedColumn, Column, CreateDateColumn } from 'typeorm';

@Entity('locais')
export class Local {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column()
  bloco: string;

  @Column()
  sala: string;

  @Column()
  campus: string;

  @CreateDateColumn({ name: 'criado_em' })
  criadoEm: Date;
}
