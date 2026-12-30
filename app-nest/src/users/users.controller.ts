import { Body, Controller, Post, Res } from '@nestjs/common';
import type { Response } from 'express';
import { UsersService } from './users.service.js';

@Controller('users')
export class UsersController {
    constructor(private readonly userService: UsersService) {}

    @Post()
    createUser(@Body() body: any, @Res() res: Response) {
        const result = this.userService.createUser(body);
        return res.status(201).json(result);
    }
}
