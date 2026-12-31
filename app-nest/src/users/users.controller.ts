import { Body, Controller, Delete, Get, Param, Patch, Post } from '@nestjs/common';
import { UsersService } from './users.service.js';
import { RegisterDto } from './dto/register.dto.js';


@Controller('users')
export class UsersController {
constructor(
    private readonly userService:UsersService
){}

@Post('register')
register(@Body() registerDto:RegisterDto){
    return this.userService.register(registerDto)
}

}
