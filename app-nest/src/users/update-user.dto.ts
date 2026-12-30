import { Optional } from "@nestjs/common";
import { IsEmail, IsInt, IsString, Min } from "class-validator";

export class UpdateUserDto{
    @Optional()
    @IsString()
    name?:string;

    @IsEmail()
    @Optional()
    email ?:string;

    @IsInt()
    @Optional()
    @Min(18)
    age ?:number

    @IsString()
    @Optional()
    password?:string

}