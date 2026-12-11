import { Body, Controller, Get, Param, ParseIntPipe, Post } from '@nestjs/common';
import { TweetService } from './tweet.service.js';
import { CreateTweetDto } from './dtos/create-tweet.dto.js';

@Controller('tweet')
export class TweetController {
  constructor(private readonly tweetService: TweetService) { }

  @Get()
  getAllTweets(){
    return this.tweetService.getAllTweets()
  }

  @Post(':userId')
  createTweet(
    @Param('userId', ParseIntPipe) userId: number,
    @Body() tweet: CreateTweetDto
  ) {
    // find the user
    return this.tweetService.createTweet(userId , tweet)
  }
}
