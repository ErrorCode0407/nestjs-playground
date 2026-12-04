import { Injectable } from '@nestjs/common';
import { UsersService } from '../users/users.service.js';

@Injectable()
export class AuthService {
  constructor(private readonly userService: UsersService){}

  login(email: string , password: string):string {
    return 'login'
  }
}
