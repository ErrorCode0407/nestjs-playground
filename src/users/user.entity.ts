import { Column, CreateDateColumn, DeleteDateColumn, Entity, OneToMany, OneToOne, PrimaryGeneratedColumn, UpdateDateColumn } from "typeorm";
import { ProfileEntity, type ProfileEntity as profileType } from "../profile/profile.entity.js";
import { TweetEntity, type TweetEntity as tweetType } from "../tweet/tweet.entity.js";

@Entity('users')
export class UserEntity {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({
    type: "varchar",
    length: 20,
    unique: true,
    nullable: false
  })
  user_name: string;

  @Column({
    type: "varchar",
    unique: true,
    nullable: false,
    length: 100
  })
  email: string;

  @Column({
    type: "varchar",
    nullable: false,
    length: 100
  })
  password: string;

  @CreateDateColumn()
  created_At: Date;

  @UpdateDateColumn()
  updated_At: Date;

  @DeleteDateColumn()
  deleted_At: Date;

  @OneToOne(() => ProfileEntity, (profile) => profile.user)
  profile: profileType;

  @OneToMany(() => TweetEntity , (tweet) => tweet.user)
  tweets: tweetType;
  
}