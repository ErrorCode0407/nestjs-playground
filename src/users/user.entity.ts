import { Column, Entity, PrimaryGeneratedColumn } from "typeorm";


@Entity('users')
export class User {
  @PrimaryGeneratedColumn()
  user_id: number;

  @Column({
    type: "varchar",
    nullable: false,
    length: 20
  })
  first_name: string;

  @Column({
    type: "varchar",
    nullable: false,
    length: 100
  })
  last_name: string;

  @Column({
    type: "varchar",
    unique: true,
    nullable: false,
    length: 100
  })
  email: string

  @Column({
    type: "varchar",
    nullable: false,
    length: 100
  })
  password: string

  @Column({
    nullable: true,
    type: "varchar",
    length: 10
  })
  gender: string
}