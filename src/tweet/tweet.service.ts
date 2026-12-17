import { BadRequestException, Injectable, NotFoundException, RequestTimeoutException } from '@nestjs/common';
import { UsersService } from '../users/users.service.js';
import { InjectRepository } from '@nestjs/typeorm';
import { TweetEntity } from './tweet.entity.js';
import { HashtagService } from '../hashtag/hashtag.service.js';
import { PaginationProvider } from '../common/pagination/pagination.provider.js';
import type { CreateTweetDto } from './dtos/create-tweet.dto.js';
import type { Repository } from 'typeorm';
import type { UpdateTweetDto } from './dtos/update-tweet.dto.js';
import type { PaginationQueryDto } from '../common/pagination/dtos/pagination-query.dto.js';
import type { PaginationInterface } from '../common/pagination/pagination.interface.js';

@Injectable()
export class TweetService {
  constructor(
    private readonly userService: UsersService,
    private readonly hashtagService: HashtagService,

    @InjectRepository(TweetEntity)
    private tweetRepository: Repository<TweetEntity>,

    private readonly paginationProvider: PaginationProvider
  ) { };

  async getAllTweets(paginationQueryDto: PaginationQueryDto): Promise<PaginationInterface<TweetEntity>> {
    try {
      return await this.paginationProvider.paginationQuery(
        paginationQueryDto,
        this.tweetRepository,
        undefined,
        { user: true, hashtags: true }
      )
    } catch (error) {
      console.log(error)
      throw new RequestTimeoutException('An error has occurred. please try again later')
    }
  }

  async getUserTweets(userId: number, paginationQueryDto: PaginationQueryDto): Promise<PaginationInterface<TweetEntity>> {
    let user = await this.userService.getUserById(userId)

    return await this.paginationProvider.paginationQuery(
      paginationQueryDto,
      this.tweetRepository,
      { user: { id: user.id } },
      { user: true, hashtags: true }
    )
  }

  async createTweet(userId: number, tweetDto: CreateTweetDto) {
    // find the user
    const user = await this.userService.getUserById(userId)

    // get hashtags
    let hashtags;
    if (tweetDto.hashtags) {
      hashtags = await this.hashtagService.findHashtags(tweetDto.hashtags);

      if (hashtags.length != tweetDto.hashtags.length)
        throw new BadRequestException('Some of your tags are unavailable.');
    }

    // create tweet
    let newTweet = this.tweetRepository.create({
      ...tweetDto,
      user,
      hashtags,
    })

    // save tweet
    await this.tweetRepository.save(newTweet)

    return 'Tweet written successfully'
  }

  async getTweetById(tweetId: number) {
    let tweet = await this.tweetRepository.findOneBy({ id: tweetId })

    if (!tweet) throw new NotFoundException("tweet by given id was not found");

    return tweet
  }

  async updateTweet(tweetId: number, tweetDto: UpdateTweetDto) {
    // find tweet
    let tweet = await this.getTweetById(tweetId)

    // get all hashtags
    let oldHashtags = tweet.hashtags;
    if (tweetDto.hashtags) {
      oldHashtags = await this.hashtagService.findHashtags(tweetDto.hashtags)

      if (oldHashtags.length != tweetDto.hashtags.length)
        throw new BadRequestException('Some of your tags are unavailable.');
    };

    // update tweet and save it
    tweet.content = tweetDto.content ?? tweet.content;
    tweet.image = tweetDto.image ?? tweet.image;
    tweet.hashtags = oldHashtags;

    const newTweet = await this.tweetRepository.save(tweet)
    return newTweet;
  }

  async deleteTweet(tweetId: number) {
    // find tweet
    let tweet = await this.getTweetById(tweetId)

    const result = await this.tweetRepository.delete({ id: tweet.id })

    if (!result.affected) throw new NotFoundException('user by given id was not found');

    return 'tweet was deleted successfully'
  }

}
