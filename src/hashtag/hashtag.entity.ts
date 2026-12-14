import { Column, Entity, PrimaryGeneratedColumn } from "typeorm";


@Entity('hashtags')
export class HashtagEntity {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({
    type: 'text',
    unique: true,
    nullable: false
  })
  name: string;
}