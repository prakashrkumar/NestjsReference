import {IsEmail,IsInt,IsNotEmpty,IsString, Min, MinLength, minLength} from "class-validator"
export class RegisterDto{
   @IsNotEmpty({message:"Name is Required"})
   name!:string;

   @IsEmail({},{message:"pleae enter a valid email"})
   email!:string;

   @IsNotEmpty({message:"Password is requores"})
   @MinLength(8,{message:"oasswrod matkest 8 chae"})
   password!:string;
}