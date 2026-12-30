import { BadRequestException, Body, ConflictException, Controller, DefaultValuePipe, Delete, ForbiddenException, Get, HttpCode, HttpException, InternalServerErrorException, NotFoundException, Param, ParseBoolPipe, ParseFloatPipe, ParseIntPipe, ParseUUIDPipe, Patch, Post, Put, Query, Res, UnauthorizedException } from '@nestjs/common';
import type { Response } from 'express';
import { UsersService } from './users.service.js';
import { CreateUserDto } from './dto/create-user.dto.js';
import { UppercasePipe } from '../uppercase/uppercase.pipe.js';
import { AgePipe } from '../age/age.pipe.js';
import { TrimPipe } from '../trim/trim.pipe.js';

@Controller('users')
export class UsersController {
    constructor(private readonly userService: UsersService) {}
 @Get('test')
 testExp(){
    throw new HttpException("something went to wrong",400)
 }
 @Get(':id')
 getUser(
    @Param('id') id:string
 ){
    if(isNaN(Number(id))){
        throw  new BadRequestException("User ID must be a Number");
    }
    return {
        id,
        message:"Valid user Id"
    }

  

 }

  @Get('profile')
    getProfile(){
     const isAuth=false;
       if(!isAuth) {
        throw new UnauthorizedException("please login first");
       }
       return {
        message:"profile data"
       }
    }

     @Get('admin')
    getAdminData(){
     const isAdmin=false;
       if(!isAdmin) {
        throw new ForbiddenException("you do not have admin access");
       }
       return {
        message:"admin data"
       }
    }


      @Get(':id')
    getUserNotFound(@Param('id') id:string){
     const user=null;
       if(!user) {
        throw new NotFoundException("User Not found");
       }
       return {
        message:"user data"
       }
    }

   @Post() 
   createUser(@Body() body:any){
    const existingUser=true;
    if(existingUser){
        throw new ConflictException("Email is already exist")
    }
    return {
        message:"User create successsfully"
    }
   }
   @Get('server-error')
   getServer(){
    throw new InternalServerErrorException("someting went worng")
   }





   

    

  
}
