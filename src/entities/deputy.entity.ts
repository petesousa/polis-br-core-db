import {
  Entity,
  Column,
  PrimaryColumn,
  JoinColumn,
  ManyToOne,
  Index,
} from 'typeorm';
import { Legislature } from './legislature.entity';
import { State } from './state.entity';
import { City } from './city.entity';

@Entity({ name: 'deputy' })
@Index('deputy_state_idx', ['stateId'])
@Index('deputy_city_idx', ['cityId'])
@Index('deputy_first_leg_idx', ['firstLegislatureId'])
@Index('deputy_last_leg_idx', ['lastLegislatureId'])
export class Deputy {
  @PrimaryColumn({ type: 'int' })
  id: number;

  @Column()
  name: string;

  @Column({ name: 'first_legislature_id', type: 'int' })
  firstLegislatureId: number;

  @ManyToOne(() => Legislature, { onDelete: 'RESTRICT' })
  @JoinColumn({
    name: 'first_legislature_id',
    foreignKeyConstraintName: 'deputy_first_legislature_id_fkey',
  })
  firstLegislature: Legislature;

  @Column({ name: 'last_legislature_id', type: 'int' })
  lastLegislatureId: number;

  @ManyToOne(() => Legislature, { onDelete: 'RESTRICT' })
  @JoinColumn({
    name: 'last_legislature_id',
    foreignKeyConstraintName: 'deputy_last_legislature_id_fkey',
  })
  lastLegislature: Legislature;

  @Column({ name: 'full_name' })
  fullName: string;

  @Column({ type: 'char', length: 1 })
  gender: 'M' | 'F';

  @Column({
    name: 'social_networks',
    type: 'text',
    array: true,
    nullable: true,
  })
  socialNetworks?: string[];

  @Column({ type: 'text', nullable: true })
  website?: string;

  @Column({ name: 'birth_date', type: 'date', nullable: true })
  birthDate?: Date;

  @Column({ name: 'death_date', type: 'date', nullable: true })
  deathDate?: Date;

  @Column({ name: 'state_id', type: 'int', nullable: true })
  stateId: number;

  @ManyToOne(() => State, { onDelete: 'SET NULL' })
  @JoinColumn({
    name: 'state_id',
    foreignKeyConstraintName: 'deputy_state_id_fkey',
  })
  state: State;

  @Column({ type: 'char', length: 2 })
  stateNameRaw: string;

  @Column({ name: 'city_id', type: 'int', nullable: true })
  cityId: number;

  @ManyToOne(() => City, { onDelete: 'SET NULL' })
  @JoinColumn({
    name: 'city_id',
    foreignKeyConstraintName: 'deputy_city_id_fkey',
  })
  city: City;

  @Column()
  cityNameRaw: string;
}
