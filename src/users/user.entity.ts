import { Column, CreateDateColumn, DeleteDateColumn, Entity, PrimaryGeneratedColumn, UpdateDateColumn } from "typeorm";

@Entity('users')
export class UserEntity {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({
    type: "varchar",
    length: 20,
    nullable: false
  })
  user_name: string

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

  @CreateDateColumn()
  created_At: Date;

  @UpdateDateColumn()
  updated_At: Date;

  @DeleteDateColumn()
  deleted_At: Date;
}