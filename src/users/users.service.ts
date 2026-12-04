import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { User } from './user.entity.js';
import { Repository } from 'typeorm';
import { createUserDto } from './dtos/create-user.dto.js';

@Injectable()
export class UsersService {

  constructor (
    @InjectRepository(User)
    private userRepository: Repository<User>
  ){}

  getAllUsers (){
    return this.userRepository.find()
  }

  async createUser (userDto: createUserDto){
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
