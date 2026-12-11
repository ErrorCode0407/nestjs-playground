import { Column, Entity, JoinColumn, OneToOne, PrimaryGeneratedColumn } from "typeorm";
import { UserEntity, type UserEntity as userType} from "../users/user.entity.js";

@Entity('profiles')
export class ProfileEntity {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({
    type: "varchar",
    nullable: true,
    length: 20
  })
  first_name: string;

  @Column({
    type: "varchar",
    nullable: true,
    length: 100
  })
  last_name: string;

  @Column({
    type: "timestamp",
    nullable: true,
  })
  dateOfBirth: Date;

  @Column({
    type: "text",
    nullable: true
  })
  bio: string;

  @Column({
    nullable: true,
    type: "varchar",
    length: 10
  })
  gender: string;

  @Column({
    type: 'text',
    nullable: true
  })
  avatar: string;

  @OneToOne(() => UserEntity, (user) => user.profile , {onDelete: 'CASCADE'})
  @JoinColumn({name: 'user_id'})
  user: userType;
}