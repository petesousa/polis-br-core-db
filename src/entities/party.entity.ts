import {
  Entity,
  Column,
  PrimaryColumn,
  JoinColumn,
  ManyToOne,
  Index,
  Unique,
} from 'typeorm';

import { Legislature } from './legislature.entity';
import { Deputy } from './deputy.entity';

export type PartySituation = 'Ativo' | 'Inativo' | 'Extinto';

@Entity({ name: 'party' })
@Unique('party_code_key', ['code'])
@Index('party_name_idx', ['name'])
@Index('party_leader_deputy_id_idx', ['leaderDeputyId'])
@Index('party_last_status_legislature_idx', ['lastStatusLegislatureId'])
export class Party {
  @PrimaryColumn({ type: 'int' })
  id: number;

  @Column()
  code: string;

  @Column()
  name: string;

  @Column({ name: 'number', type: 'int', nullable: true })
  number?: number;

  @Column({ name: 'last_status_date', type: 'timestamptz', nullable: true })
  lastStatusDate?: Date;

  @Column({ name: 'last_status_legislature_id', type: 'int', nullable: true })
  lastStatusLegislatureId?: number;

  @ManyToOne(() => Legislature, { onDelete: 'SET NULL' })
  @JoinColumn({
    name: 'last_status_legislature_id',
    foreignKeyConstraintName: 'party_last_status_legislature_id_fkey',
  })
  lastStatusLegislature?: Legislature;

  @Column({ type: 'varchar', length: 16 })
  situation: PartySituation;

  @Column({ name: 'leader_deputy_id', type: 'int', nullable: true })
  leaderDeputyId?: number;

  @ManyToOne(() => Deputy, { onDelete: 'SET NULL' })
  @JoinColumn({
    name: 'leader_deputy_id',
    foreignKeyConstraintName: 'party_leader_deputy_id_fkey',
  })
  leaderDeputy?: Deputy;

  @Column({ name: 'website', type: 'text', nullable: true })
  website?: string;

  @Column({ name: 'logo_url', type: 'text', nullable: true })
  logoUrl?: string;
}
