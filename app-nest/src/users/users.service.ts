import { Injectable } from '@nestjs/common';
import { CreateUserDto } from './dto/create-user.dto.js';

@Injectable()
export class UsersService {
    private users: any[] = [
        { id: 1, name: "prakash kumar", email: "prakashr17032000@gmail.com" },
        { id: 2, name: "Pooja Bhushan", email: "poojaBhushan@gmail.com" },
        { id: 3, name: "Ramesh kumar", email: "rk847409@gmail.com" }
    ];

    getAllUsers() {
        return {
            success: true,
            message: "user found successfully",
            data: this.users
        };
    }

    getUserById(id: number) {
        const user = this.users.find(user => user.id === id);
        return user;
    }
    createUser(createUserDto:CreateUserDto){
        const newUser={
            id:this.users.length=1,
            ...createUserDto
        }
     this.users.push(newUser);
     return {
        success:true,
        meassge:"user create successfully",
        data:newUser
     }
    }

    updateByput(id: number, updateUser: any) {
        const index = this.users.findIndex(user => user.id === id);
        if (index === -1) {
            return { message: "user not found" };
        }
        this.users[index] = { id, ...updateUser };
        return {
            message: "user update",

            data: this.users[index]
        };
    }

    updateByPatch(id: number, updateUser: any) {
        const user = this.users.find(user => user.id === id);
        if (!user) {
            return { message: "user not found" };
        }
        Object.assign(user, updateUser);
        return {
            message: "user update",
            data: user
        };
    }
deleteUser(id:number){
    const index=this.users.findIndex(user=>user.id===id)
    if(index===1){
        return {
            success:false,
            message:"user not found"
        }
    }

    const  deleteUser=this.users[index]
    this.users.slice(index,1)
    return {
        success:true,
        message:"user delete succesfully",
        data:{
            deleteUser
        }
    }

}

}
