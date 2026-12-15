import { Column, DeleteDateColumn, Entity, ManyToMany, PrimaryGeneratedColumn } from "typeorm";
import { type TweetEntity as tweetType , TweetEntity } from "../tweet/tweet.entity.js";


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

  @DeleteDateColumn()
  deleted_At: Date;

  @ManyToMany(() => TweetEntity,(tweet) => tweet.hashtags)
  tweets: tweetType[]
}