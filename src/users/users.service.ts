import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { UserEntity } from './user.entity.js';
import { Repository } from 'typeorm';
import { CreateUserDto } from './dtos/create-user.dto.js';

@Injectable()
export class UsersService {

  constructor (
    @InjectRepository(UserEntity)
    private userRepository: Repository<UserEntity>
  ){}

  getAllUsers (){
    return this.userRepository.find()
  }

  async createUser (userDto: CreateUserDto){
    // validate duplicated email
    const dupEmail = await this.userRepository.findOne({
      where: {email: userDto.email}
    })

    if (dupEmail){
      return 'the user with the given email already exist!'
    }

    // create the user
    const newUser = this.userRepository.create(userDto);
    await this.userRepository.save(newUser);
    return 'user has been created'
  }

  getUserById (userId: number):string {
    return 'user By ID'
  }

  updateUser (userId: number):string {
    return 'user has been updated'
  }
  
}
