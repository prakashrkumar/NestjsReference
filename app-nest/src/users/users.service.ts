import { Injectable } from '@nestjs/common';

@Injectable()
export class UsersService {
    getUser(userId:string,orderId:string){
    return `user Id:${userId}  and order id:${orderId}`;
    
    }
    createUser(){
        
    }
}
