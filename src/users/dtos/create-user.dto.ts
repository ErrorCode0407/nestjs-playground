import { IsEmail, IsNotEmpty, IsString, MaxLength, MinLength } from "class-validator";

export class CreateUserDto{
  @IsString({message: "last_name should be a string value."})
  @IsNotEmpty({message: "last_name cannot be empty"})
  @MinLength(5 , {message: "last_name must be at least 5 character"})
  @MaxLength(20)
  user_name: string

  @IsEmail({} , {message:"please enter a valid email"})
  @IsNotEmpty({message: "email cannot be empty"})
  @MaxLength(100)
  email: string

  @IsString({message: "password should be a string value."})
  @IsNotEmpty({message: "password cannot be empty"})
  @MinLength(8 , {message: "password must be at least 8 character"})
  @MaxLength(100)
  password: string
}