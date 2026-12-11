import { Injectable } from '@nestjs/common';
import { UsersService } from '../users/users.service.js';
import { CreateTweetDto } from './dtos/create-tweet.dto.js';
import { InjectRepository } from '@nestjs/typeorm';
import { TweetEntity } from './tweet.entity.js';
import { Repository } from 'typeorm';

@Injectable()
export class TweetService {
  constructor(
    private readonly userService: UsersService,

    @InjectRepository(TweetEntity)
    private tweetRepository: Repository<TweetEntity>
  ) { }

  getAllTweets() {
    return this.tweetRepository.find({
      relations:{
        user: true
      }
    })
  }

  async createTweet(userId: number, tweet: CreateTweetDto) {
    // find the user
    // i know this method is wrong; i just want to try it out
    let user = await this.userService.getUserById(userId)
    if (typeof (user) !== 'object') {
      return 'user not found'
    }

    // create tweet
    let newTweet = this.tweetRepository.create(tweet)
    newTweet.user = user

    // save tweet
    await this.tweetRepository.save(newTweet)

    return 'Tweet written successfully'
  }


}
