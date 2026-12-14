import { Injectable } from '@nestjs/common';
import { UsersService } from '../users/users.service.js';
import { CreateTweetDto } from './dtos/create-tweet.dto.js';
import { InjectRepository } from '@nestjs/typeorm';
import { TweetEntity } from './tweet.entity.js';
import { Repository } from 'typeorm';
import { HashtagService } from '../hashtag/hashtag.service.js';
import { UpdateTweetDto } from './dtos/update-tweet.dto.js';

@Injectable()
export class TweetService {
  constructor(
    private readonly userService: UsersService,
    private readonly hashtagService: HashtagService,

    @InjectRepository(TweetEntity)
    private tweetRepository: Repository<TweetEntity>
  ) { }

  getUserTweets(userId: number){
    return this.tweetRepository.find({
      where: {
        user: {id: userId}
      },
      relations: {
        user: true,
        hashtags: true
      }
    });
  }

  async createTweet(userId: number, tweet: CreateTweetDto) {
    // find the user
    // i know this method is wrong; i just want to try it out
    let user = await this.userService.getUserById(userId)
    if (typeof (user) !== 'object') {
      return 'user not found'
    }
    
    let tags;
    if (tweet.hashtags){
      // get tags
      tags = await this.hashtagService.findHashtags(tweet.hashtags)
    
      if (tags.length != tweet.hashtags.length){
        return 'Some of your tags are unavailable.'
      }
    }

    // create tweet
    let newTweet = this.tweetRepository.create({
      ...tweet,
      user,
      hashtags: tags,
    })

    // save tweet
    await this.tweetRepository.save(newTweet)

    return 'Tweet written successfully'
  }

  async updateTweet(tweetId: number, newTweet: UpdateTweetDto){
    // btw i know this is wrong, just for test -_-

    // find tweet by id
    let tweet = await this.tweetRepository.findOneBy({id: tweetId});
    
    if (!tweet){
      return 'tweet not found'
    };

    // find all hashtags
    let tags = tweet.hashtags;
    if (newTweet.hashtags){
      tags = await this.hashtagService.findHashtags(newTweet.hashtags)

      if (tags.length != newTweet.hashtags.length){
        return 'Some of your tags are unavailable.'
      }
    };

    tweet.content = newTweet.content ?? tweet.content;
    tweet.image = newTweet.image ?? tweet.image;
    tweet.hashtags = tags;

    const result = await this.tweetRepository.save(tweet)

    return result;
  }
  

  async deleteTweet(tweetId: number) {
    const tweet = await this.tweetRepository.findOneBy({id: tweetId})
    if (!tweet){
      return 'tweet not found'
    }
    await this.tweetRepository.delete({
      id: tweet.id
    })

    return 'tweet was deleted successfully'
  }


}
