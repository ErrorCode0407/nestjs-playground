import { Column, CreateDateColumn, Entity, JoinColumn, JoinTable, ManyToMany, ManyToOne, PrimaryGeneratedColumn, UpdateDateColumn } from "typeorm";
import { UserEntity, type UserEntity as userType } from "../users/user.entity.js";
import { type HashtagEntity as tagType ,HashtagEntity } from "../hashtag/hashtag.entity.js";

@Entity('tweets')
export class TweetEntity {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({
    type: 'text',
    nullable: false
  })
  content: string;

  @Column({
    type: 'text',
    nullable: true
  })
  image?: string;

  @CreateDateColumn()
  created_At: Date;

  @UpdateDateColumn()
  updated_At: Date;

  @ManyToOne(() => UserEntity , (user) => user.tweets)
  @JoinColumn({name: "user_id"})
  user: userType

  @ManyToMany(() => HashtagEntity,(hashtag) => hashtag.tweets)
  @JoinTable({name: "tweet_hashtag",
    joinColumn: {
      name: 'tweet_id',
      referencedColumnName: 'id',
    },
    inverseJoinColumn:{
      name: 'hashtag_id',
      referencedColumnName: 'id'
    }
  })
  hashtags: tagType[];
}