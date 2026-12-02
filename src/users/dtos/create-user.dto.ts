import { IsEmail, IsNotEmpty, IsNumber, IsOptional, IsString, MinLength } from "class-validator";

export class createUserDto{
  id: number
  
  @IsString({message: "name must be an string"})
  @IsNotEmpty({message: "name cannot be empty"})
  @MinLength(3 , {message: "name must be at least 3 character"})
  name: string

  @IsOptional()
  @IsString({message: "family must be an string"})
  @IsNotEmpty({message: "family cannot be empty"})
  @MinLength(5 , {message: "family must be at least 5 character"})
  family: string

  @IsEmail({} , {message:"please enter a valid email"})
  @IsNotEmpty({message: "email cannot be empty"})
  @MinLength(10 , {message: 'email must be at least 10 character'})
  email: string

  @IsOptional()
  @IsNumber()
  age: number
  
  @IsOptional()
  gender: string
}