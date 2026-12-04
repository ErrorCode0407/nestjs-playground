import { Injectable } from '@nestjs/common';

@Injectable()
export class UsersService {
  users: {id: number, name: string, family: string, email: string, age: number, gender: "male" | "female", password: string}[] =
  [
    {id: 1 , name: "arthur", family: "morgan", email: "arthur@gmail.com", age: 30, gender: "male", password: "1234"},
    {id: 2 , name: "dutch" , family: "van der linde" , email: "dutch@gmail.com", age: 40 , gender: "male", password: "1234"},
    {id: 3 , name: "sadie", family: "adler", age: 28, email: "sadie@gmail.com", gender: "female", password: "1234"},
    {id: 4 , name: "john" , family: "marston" , age: 20, email: "john@gmail.com", gender: "male", password: "1234"},
    {id: 5 , name: "grimshaw" , family: "grave", age : 50, email: "grimshaw@gmail.com", gender: 'female', password: "1234"}
  ];

  // just for test i remove the object output
  getAllUsers (gender?: string) {
    if (gender){
      let result = this.users.filter(u => u.gender === gender)
      if (result.length > 0){
        return result
      }
    }
    return this.users
  }

  createUser (user: object) :object {
    return {
      success: true,
      data: user,
      message: 'user has been created'
    }
  }

  // just for test i remove the object output
  getUserById (id: number) {
    let user = this.users.find(x => x.id === id)
    let checkUser = user ? {success : true , user } : {success : false , data: "user not found"}
    
    return checkUser;
  }

  updateUser (user: object) :object {
    return {
      success: true,
      data: user,
      message: 'user has been updated'
    }
  }
  
}
