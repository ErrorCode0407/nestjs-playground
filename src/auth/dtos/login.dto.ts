import { IsNotEmpty, IsString, MaxLength, MinLength } from "class-validator";

export class LoginDto{
  @IsString()
  @IsNotEmpty()
  @MinLength(5)
  @MaxLength(20)
  user_name: string;

  @IsString()
  @IsNotEmpty()
  @MinLength(8)
  @MaxLength(100)
  password: string;
}