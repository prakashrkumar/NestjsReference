import { Body, Controller, Delete, Get, Param, Patch, Post, Req, UseGuards } from '@nestjs/common';
import { UsersService } from './users.service.js';
import { RegisterDto } from './dto/register.dto.js';
import { LoginDto } from './dto/login.dto.js';
import { JwtAuthGuard } from '../auth/jwt-auth/jwt-auth.guard.js';
import { RolesGuard } from '../auth/jwt-auth/role.guard.js';
import { request } from 'http';
import { Roles } from '../auth/jwt-auth/roles.decorator.js';


type AuthenticatedRequest=Request &{
    user:{
        sub:number,
        email:string,
        iat:number,
        exp:number
    }
}
//@UseGuards(JwtAuthGuard) // yaha per laga ge to all routest per
@Controller('users')
export class UsersController {
constructor(
    private readonly userService:UsersService
){}

@Post('register')
register(@Body() registerDto:RegisterDto){
    return this.userService.register(registerDto)
}

@Post('login')
Login(@Body() loginDto:LoginDto){
    return this.userService.Login(loginDto)
}




// auth-Guard go banya usko test karne ke tiye
@UseGuards(JwtAuthGuard)
@Get('profile')
getProfile(@Req() request:AuthenticatedRequest){
    return {
            message:"Authenticated req successfully",
            user:{
               id:request.user.sub,
               email:request.user.email
        }
    }

}
@UseGuards(JwtAuthGuard)
@Get('dashboard')
getDash(@Req()request:AuthenticatedRequest){
    return {
        message:"Welcome to on my dashboard page",
        userId:request.user.sub
    }
}

@UseGuards(JwtAuthGuard, RolesGuard)
@Roles('admin')
@Get('adminuser')
getAdminData(){
    return {
        message:"Wellcome Admin",
        data:'Only AAdmin can access'
    }
}

// test frontend ko access de rahahai ya nahi
@Get()
getUser(){
    return [
        {id:1,name:"prakash1",role:"Developer"},
        {id:2,name:"prakash2",role:"Develope2"}
    ]
}

}

