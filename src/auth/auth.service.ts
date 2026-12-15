import { Inject, Injectable } from '@nestjs/common';
import { UsersService } from '../users/users.service.js';
import type { ConfigType } from '@nestjs/config';
import authConfig from './config/auth.config.js';

@Injectable()
export class AuthService {
  constructor(
    private readonly userService: UsersService,
    
    @Inject(authConfig.KEY)
    private readonly authConfiguration: ConfigType<typeof authConfig>
  ){}

  login(email: string , password: string):string {
    console.log(this.authConfiguration.sharedSecret)
    return 'login'
  }
}
