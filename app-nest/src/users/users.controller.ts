import { Controller, Get, Param } from '@nestjs/common';
import { UsersService } from './users.service.js';

@Controller('users')
export class UsersController {
    constructor(private readonly userService:UsersService){}
    @Get(":userId/order/:orderId")
    getUser(
        @Param('userId') userId:string,
        @Param('orderId') orderId:string,
)

        {
        return this.userService.getUser(userId,orderId);
    }
    


}
