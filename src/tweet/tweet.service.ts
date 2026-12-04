import { Injectable } from '@nestjs/common';
import { UsersService } from '../users/users.service.js';

@Injectable()
export class TweetService {
  constructor (private readonly userService: UsersService){}

  tweets: {userId: number, content: string, date: Date} [] = [
    {userId: 1, content: "i guess im afraid" , date: new Date("2018-01-01")},
    {userId: 2, content: "we need money or we are dead" , date: new Date("2018-02-02")},
    {userId: 4, content: "i miss mr pearson" , date: new Date("2018-04-04")}
  ]

  getUserTweets(userId: number):string {
    return 'some tweet of this user'
  }


}
