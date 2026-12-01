import { Controller, Get, Param, Post, Query } from '@nestjs/common';
import { UsersService } from './users.service.js';

// http://localhost:3000/users
@Controller('users')
export class UsersController {
  constructor (private readonly usersService: UsersService){}

  // get: /users
  @Get()
  getAllUsers (@Query('gender') gender: string):object[] {
    return this.usersService.getAllUsers(gender);
  }

  // post: /users
  @Post()
  createUser ():string {
    return this.usersService.createUser();
  }

  // get: /users/userId
  @Get(':userId')
  getUserById (@Param('userId') userId: string) :object {
    return this.usersService.getUserById(Number(userId));
  }
}
