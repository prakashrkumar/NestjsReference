import { Body, Controller, Get, HttpCode, Param, Post, Query, Res} from '@nestjs/common';
import type { Response } from 'express';
import { UsersService } from './users.service.js';

@Controller('users')
export class UsersController {
    constructor(private readonly userService:UsersService){}

    @Get()
    getUser(@Res() res: Response){
        return res.status(200).json({
            success: true,
            message: "users found successfully",
        });
    }

    @Post()
    @HttpCode(200)
    createUser(@Body() body: any) {
        return {
            "success": true,
            "message": "user create successfully",
            "data": {
                body
            }
        }
    }
}
