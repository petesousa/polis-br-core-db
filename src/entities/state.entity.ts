import { Entity, Column, PrimaryColumn } from 'typeorm';

@Entity({ name: 'state' })
export class State {
	@PrimaryColumn({ type: 'int' })
	id: number;

	@Column({ type: 'char', length: 2, unique: true })
	uf: string;

	@Column()
	name: string;

	@Column({ name: 'region_code', type: 'int' })
	regionCode: number;

	@Column({ name: 'region_name' })
	regionName: string;
}
