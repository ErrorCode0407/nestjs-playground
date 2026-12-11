import { IsDate, IsNotEmpty, IsOptional, IsString, MaxLength, MinLength } from "class-validator";

export class CreateProfileDto{
  @IsString()
  @MinLength(3)
  @MaxLength(20)
  @IsOptional()
  @IsNotEmpty()
  first_name: string;

  @IsString()
  @MinLength(5)
  @MaxLength(100)
  @IsOptional()
  @IsNotEmpty()
  last_name: string;
  
  @IsString()
  @IsOptional()
  @IsNotEmpty()
  @MaxLength(10)
  @IsOptional()
  @IsNotEmpty()
  gender: string;

  @IsDate()
  @IsOptional()
  @IsNotEmpty()
  dateOfBirth: Date;

  @IsString()
  @IsOptional()
  @IsNotEmpty()
  bio: string;

  @IsString()
  @IsOptional()
  @IsNotEmpty()
  avatar: string;
}