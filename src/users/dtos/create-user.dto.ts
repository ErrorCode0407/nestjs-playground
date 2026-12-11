import { IsEmail, IsNotEmpty, IsString, MaxLength, MinLength } from "class-validator";

export class CreateUserDto{
  @IsString()
  @IsNotEmpty()
  @MinLength(5)
  @MaxLength(20)
  user_name: string;

  @IsEmail({} , {message:"please enter a valid email"})
  @IsNotEmpty()
  @MaxLength(100)
  email: string;

  @IsString()
  @IsNotEmpty()
  @MinLength(8)
  @MaxLength(100)
  password: string;
}