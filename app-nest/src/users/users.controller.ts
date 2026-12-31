import { Body, Controller, Delete, Get, Param, Patch, Post } from '@nestjs/common';
import { UsersService } from './users.service.js';
import { RegisterDto } from './dto/register.dto.js';
import { LoginDto } from './dto/login.dto.js';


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

}
