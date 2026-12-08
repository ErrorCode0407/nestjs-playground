import { IsDate, IsNotEmpty, IsOptional, IsString, MaxLength, MinLength } from "class-validator";

export class CreateProfileDto{
  @IsString({message: "first_name should be a string value."})
  @MinLength(3 , {message: "first_name must be at least 3 character"})
  @MaxLength(20)
  @IsOptional()
  first_name?: string;

  @IsString({message: "last_name should be a string value."})
  @MinLength(5 , {message: "last_name must be at least 5 character"})
  @MaxLength(100)
  @IsOptional()
  last_name?: string;
  
  @IsString({message: "gender should be a string value."})
  @IsOptional()
  @MaxLength(10)
  @IsOptional()
  gender?: string;

  @IsDate()
  @IsOptional()
  dateOfBirth?: Date;

  @IsString({message: "bio should be a string value."})
  @IsOptional()
  bio?: string;

  @IsString()
  @IsOptional()
  avatar?: string;
}