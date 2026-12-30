import { IsEmail, IsEmpty, IsNotEmpty, IsNumber, IsString, MaxLength } from "class-validator";

export class CreateUserDto{
    @IsString()
    @IsNotEmpty()
    name!:string; // miniatory
    @IsEmail()
    email!:string;
    @MaxLength(6)
    password?:string; // optional
    @IsNumber()
    age:number
}