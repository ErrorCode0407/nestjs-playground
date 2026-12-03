import { Body, Controller, Get, Param, ParseIntPipe, Patch, Post, Query } from '@nestjs/common';
import { UsersService } from './users.service.js';
import { createUserDto } from './dtos/create-user.dto.js';
import { updateUserDto } from './dtos/update-user.dto.js';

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
  createUser (@Body() user: createUserDto) :object {
    return this.usersService.createUser(user);
  }

  // get: /users/userId
  @Get(':userId')
  getUserById (@Param('userId', ParseIntPipe) userId: number) :object {
    return this.usersService.getUserById(userId);
  }

  @Patch(':id')
  updateUser (@Body() user: updateUserDto) :object {
    return this.usersService.updateUser(user);
  }
}
