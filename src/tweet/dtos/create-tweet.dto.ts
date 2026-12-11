import {IsNotEmpty, IsOptional, IsString, MaxLength, MinLength } from "class-validator";

export class CreateTweetDto{
  @IsString()
  @IsNotEmpty()
  content: string;

  @IsOptional()
  @IsString()
  @IsNotEmpty()
  image: string;
}