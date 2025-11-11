import {
  Entity,
  Column,
  PrimaryColumn,
  Index,
  ManyToOne,
  JoinColumn,
  Unique,
} from 'typeorm';
import { State } from './state.entity';

@Entity({ name: 'city' })
@Unique('city_name_state_id_key', ['name', 'stateId'])
@Index('city_state_idx', ['stateId'])
export class City {
  @PrimaryColumn({ type: 'int' })
  id: number;

  @Column()
  name: string;

  @Column({ name: 'state_id', type: 'int' })
  stateId: number;

  @ManyToOne(() => State, { onDelete: 'RESTRICT' })
  @JoinColumn({
    name: 'state_id',
    foreignKeyConstraintName: 'city_state_id_fkey',
  })
  state: State;

  @Column({ type: 'char', length: 2 })
  uf: string;
}
