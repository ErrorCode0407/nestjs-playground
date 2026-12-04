import { Injectable } from '@nestjs/common';
import { UsersService } from '../users/users.service.js';

@Injectable()
export class AuthService {
  constructor(private readonly userService: UsersService){}

  // this is for testin circular dependency
  isAuthenticated: boolean = false;

  login(email: string , password: string):string {
    let user = this.userService.getAllUsers().find(user => user.email === email && user.password === password)
    if (user){
      this.isAuthenticated = true
      return 'welcome'
    }

    return 'user not found' 
  }
}
