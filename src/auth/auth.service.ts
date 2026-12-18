import { Inject, Injectable, UnauthorizedException } from '@nestjs/common';
import { UsersService } from '../users/users.service.js';
import authConfig from './config/auth.config.js';
import type { ConfigType } from '@nestjs/config';
import type { CreateUserDto } from '../users/dtos/create-user.dto.js';
import type { LoginDto } from './dtos/login.dto.js';
import { HashingProvider } from '../common/providers/hash/hashing.provider.js';

@Injectable()
export class AuthService {
  constructor(
    @Inject(authConfig.KEY)
    private readonly authConfiguration: ConfigType<typeof authConfig>,
    
    private readonly userService: UsersService,
    private readonly hashingProvider: HashingProvider
  ){}

  async signup(createUserDto: CreateUserDto){
    return await this.userService.createUser(createUserDto)
  }

  async login(loginDto: LoginDto) {
    // find user by given user_name
    const user = await this.userService.getUserByUsername(loginDto.user_name);

    // compare the password
    const compare = await this.hashingProvider.comparePassword(loginDto.password , user.password)
    if (!compare) throw new UnauthorizedException('user not found');
    
    // login user and create access-token
    return 'ok'
  }
}
