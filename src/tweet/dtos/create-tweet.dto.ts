import {IsArray, IsInt, IsNotEmpty, IsOptional, IsString } from "class-validator";

export class CreateTweetDto{
  @IsString()
  @IsNotEmpty()
  content: string;

  @IsOptional()
  @IsString()
  @IsNotEmpty()
  image: string;

  @IsOptional()
  @IsArray()
  @IsInt({each: true})
  hashtags: number[]
}