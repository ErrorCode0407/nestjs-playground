import { Body, Controller, Delete, Get, Param, ParseIntPipe, Patch, Post, Query } from '@nestjs/common';
import { UsersService } from './users.service.js';
import { CreateUserDto } from './dtos/create-user.dto.js';
import { PaginationQueryDto } from '../common/pagination/dtos/pagination-query.dto.js';

// http://localhost:3000/users
@Controller('users')
export class UsersController {
  constructor (private readonly usersService: UsersService){}

  // get: http://localhost:3000/users?page=1&limit=10
  @Get()
  getAllUsers (@Query() paginationQueryDto: PaginationQueryDto){
    return this.usersService.getAllUsers(paginationQueryDto);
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
