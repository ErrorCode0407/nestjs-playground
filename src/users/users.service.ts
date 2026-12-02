import { Injectable } from '@nestjs/common';

@Injectable()
export class UsersService {
  users: {id: number, name: string, family: string, email: string, age: number, gender: "male" | "female"}[] =
  [
    {id: 1 , name: "arthur", family: "morgan", email: "arthur@gmail.com", age: 30, gender: "male"},
    {id: 2 , name: "dutch" , family: "van der linde" , email: "dutch@gmail.com", age: 40 , gender: "male"},
    {id: 3 , name: "sadie", family: "adler", age: 28, email: "sadie@gmail.com", gender: "female"},
    {id: 4 , name: "john" , family: "marston" , age: 20, email: "john@gmail.com", gender: "male"},
    {id: 5 , name: "grimshaw" , family: "grave", age : 50, email: "grimshaw@gmail.com", gender: 'female'}
  ];


  getAllUsers (gender: string):object[] {
    if (gender){
      let result = this.users.filter(u => u.gender === gender)
      if (result.length > 0){
        return result
      }
    }
    return this.users
  }

  createUser () :string {
    return 'user has been created'
  }

  getUserById (id: number) :object {
    let getUser = this.users.find(x => x.id === id)
    if (getUser) {
      return {
        success : true,
        user: getUser
      }
    } else {
      return {
        success : false,
        data: "user not found"
      }
    }
  }
  
}
