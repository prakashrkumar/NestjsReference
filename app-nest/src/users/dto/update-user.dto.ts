import { Optional } from "@nestjs/common";
import {IsEmail,IsInt,IsString, Min,IsOptional} from "class-validator"
import { OptimisticLockVersionMismatchError } from "typeorm/browser";
export class UpdateUserDto{
    @IsString()
    @Optional()
    name ?:string;

    @IsEmail()
    @Optional()
    email?:string;
     

    @Optional()
    @IsInt()
    @Min(18)
    age?:number
}