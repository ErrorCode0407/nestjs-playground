import { Injectable } from '@nestjs/common';

@Injectable()
export class UsersService {
  users: {id: number, name: string, family: string, age: number, gender: "male" | "female"}[] =
  [
    {id: 1 , name: "arthur", family: "morgan", age: 40, gender: "male"},
    {id: 2 , name: "sadie", family: "adler", age: 28, gender: "female"}
  ];


  getAllUsers ():object {
    return this.users
  }

  createUser () :string {
    return 'user has been created'
  }
}
