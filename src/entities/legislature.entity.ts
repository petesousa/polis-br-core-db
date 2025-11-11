import { Entity, Column, PrimaryColumn, Index } from 'typeorm';

@Entity({ name: 'legislature' })
@Index('legislature_date_range_idx', ['dateStart', 'dateEnd'])
export class Legislature {
  @PrimaryColumn({ type: 'int' })
  id: number;

  @Column({ name: 'date_start', type: 'date' })
  dateStart: Date;

  @Column({ name: 'date_end', type: 'date' })
  dateEnd: Date;

  @Column({ name: 'election_year', type: 'int' })
  electionYear: number;
}
