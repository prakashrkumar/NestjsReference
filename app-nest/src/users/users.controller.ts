import { Body, Controller, Delete, Get, HttpCode, Param, Patch, Post, Put, Res } from '@nestjs/common';
import type { Response } from 'express';
import { UsersService } from './users.service.js';
import { CreateUserDto } from './dto/create-user.dto.js';

@Controller('users')
export class UsersController {
    constructor(private readonly userService: UsersService) {}

    @Get()
    getAllUsers(@Res() res: Response) {
        const users = this.userService.getAllUsers();
        return res.status(200).json({
            success: true,
            message: "user found successfully",
            data: { users }
        });
    }

    @Get(':id')
    getUserById(@Param('id') id: string) {
        const user = this.userService.getUserById(Number(id));
        return {
            success: true,
            message: "user find success",
            data: { user }
        };
    }

    @Post()
    createUser(@Body() createUser:CreateUserDto){
       return this.userService.createUser(createUser) ;
    }

    @Put(':id')
    updateByPut(
        @Param('id') id: string,
        @Body() body: any,
        @Res() res: Response
    ) {
        const user = this.userService.updateByput(Number(id), body);
        return res.status(201).json({
            success: true,
            message: "user update successfully",
            data: { user }
        });
    }


      @Patch(':id')
    updateByPatch(
        @Param('id') id: string,
        @Body() body: any,
        @Res() res: Response
    ) {
        const user = this.userService.updateByPatch(Number(id), body);
        return res.status(201).json({
            success: true,
            message: "user update successfully",
            data: { user }
        });
    }

    @Delete(":id")

    deleteUser(
        @Param('id') id :string,
        @Res() res:Response
    ){
      const user=this.userService.deleteUser(Number(id));
      return res.status(200).json({
        success:true,
        message:"user delete successfully",
        data:{
            user
        }
      })

    }
}
