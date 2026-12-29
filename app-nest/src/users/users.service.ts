import { Injectable } from '@nestjs/common';

@Injectable()
export class UsersService {
   private users=["prakash","Rupam"];
    getusers(){
        return this.users;
    }
    getTotalUser(){
        return this.users.length;
    }
}
