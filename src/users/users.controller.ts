import { Body, Controller, Delete, Get, Param, ParseIntPipe, Patch, Post, Query } from '@nestjs/common';
import { UsersService } from './users.service.js';
import { CreateUserDto } from './dtos/create-user.dto.js';

// http://localhost:3000/users
@Controller('users')
export class UsersController {
  constructor (private readonly usersService: UsersService){}

  // get: http://localhost:3000/users
  @Get()
  getAllUsers (){
    return this.usersService.getAllUsers();
  }

  // post: http://localhost:3000/users
  @Post()
  createUser (@Body() userDto: CreateUserDto){
    return this.usersService.createUser(userDto);
  }

  // get: http://localhost:3000/users/userId
  @Get(':userId')
  getUserById (@Param('userId', ParseIntPipe) userId: number){
    return this.usersService.getUserById(userId)
  }

  // Delete: http://localhost:3000/users/userId
  @Delete(':userId')
  deleteUser (@Param('userId', ParseIntPipe) userId: number){
    return this.usersService.deleteUser(userId)
  }
}
