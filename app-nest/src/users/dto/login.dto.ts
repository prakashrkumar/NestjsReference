import {IsEmail,IsInt,IsNotEmpty,IsString, Min, MinLength, minLength} from "class-validator"
export class LoginDto{
  

   @IsEmail({},{message:"pleae enter a valid email"})
   email!:string;

   @IsNotEmpty({message:"Password is requores"})

   password!:string;
}