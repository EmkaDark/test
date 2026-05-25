import {
  Column,
  CreateDateColumn,
  Entity,
  PrimaryGeneratedColumn,
} from 'typeorm';

@Entity('record')
export class Record {
  @PrimaryGeneratedColumn()
  id!: number;

  @Column()
  name!: string;

  @Column()
  volume!: number;

  @Column()
  date!: Date;

  @Column()
  initials!: string;

  @CreateDateColumn()
  created_At!: Date;
}
