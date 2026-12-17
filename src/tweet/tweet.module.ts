import { Module } from '@nestjs/common';
import { TweetController } from './tweet.controller.js';
import { TweetService } from './tweet.service.js';
import { UsersModule } from '../users/users.module.js';
import { TypeOrmModule } from '@nestjs/typeorm';
import { TweetEntity } from './tweet.entity.js';
import { HashtagModule } from '../hashtag/hashtag.module.js';
import { PaginationModule } from '../common/pagination/pagination.module.js';

@Module({
  controllers: [TweetController],
  providers: [TweetService],
  imports: [
    TypeOrmModule.forFeature([TweetEntity]),
    UsersModule,
    HashtagModule,
    PaginationModule]
})

export class TweetModule { }
