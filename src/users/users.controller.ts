import { Body, Controller, Delete, Get, Param, ParseIntPipe, Patch, Post, Query } from '@nestjs/common';
import { UsersService } from './users.service.js';
import { CreateUserDto } from './dtos/create-user.dto.js';

// http://localhost:3000/users
@Controller('users')
export class UsersController {
  constructor (private readonly usersService: UsersService){}

  // get: /
  @Get()
  getAllUsers (){
    return this.usersService.getAllUsers();
  }

  // post: /
  @Post()
  createUser (@Body() user: CreateUserDto){
    return this.usersService.createUser(user);
  }

  // get: /userId
  @Get(':userId')
  getUserById (@Param('userId', ParseIntPipe) userId: number){
    return this.usersService.getUserById(userId)
  }

  // patch: /userId
  @Patch(':userId')
  updateUser (@Param('userId', ParseIntPipe) userId: number):string {
    return 'user has been updated'
  }

  // Delete: /userId
  @Delete(':userId')
  deleteUser (@Param('userId', ParseIntPipe) userId: number){
    return this.usersService.deleteUser(userId)
  }
}
