import { Controller, Get, Post } from '@nestjs/common';
import { UsersService } from './users.service.js';

@Controller('users')
export class UsersController {
  constructor (private readonly usersService: UsersService){}

  // get: http://localhost:3000/users
  @Get()
  getAllUsers ():object {
    return this.usersService.getAllUsers();
  }

  // post: http://localhost:3000/users
  @Post()
  createUser ():string {
    return this.usersService.createUser();
  }
}
