import { IsEmail, IsNotEmpty, IsOptional, IsString, MaxLength, MinLength } from "class-validator";

export class createUserDto{
  @IsString({message: "first_name should be a string value."})
  @IsNotEmpty({message: "first_name cannot be empty"})
  @MinLength(3 , {message: "first_name must be at least 3 character"})
  @MaxLength(20)
  first_name: string

  @IsString({message: "last_name should be a string value."})
  @IsNotEmpty({message: "last_name cannot be empty"})
  @MinLength(5 , {message: "last_name must be at least 5 character"})
  @MaxLength(100)
  last_name: string

  @IsEmail({} , {message:"please enter a valid email"})
  @IsNotEmpty({message: "email cannot be empty"})
  @MaxLength(100)
  email: string

  @IsString({message: "password should be a string value."})
  @IsNotEmpty({message: "password cannot be empty"})
  @MinLength(8 , {message: "password must be at least 8 character"})
  @MaxLength(100)
  password: string
  
  @IsString({message: "gender should be a string value."})
  @IsOptional()
  @IsNotEmpty({message: "gender cannot be empty"})
  @MaxLength(10)
  gender: string
}