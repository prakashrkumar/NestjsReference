import { Injectable, NotFoundException } from '@nestjs/common';
import { Repository } from 'typeorm/browser';
import { Post } from './post.entity.js';
import { InjectRepository } from '@nestjs/typeorm';
import { User } from '../users/user.entity.js';

@Injectable()
export class PostsService {
    constructor (
        @InjectRepository(Post)
        private readonly postRespository:Repository<Post>,
         @InjectRepository(User)
        private readonly userReposiory:Repository<User>
    ){}
    async create(body:any){
        const user=await this.userReposiory.findOne({ 
            where:{
                id:body.userId
            }
    })

    if(!user){
        throw new NotFoundException("User not found")
    }
    const post=this.postRespository.create({
        title:body.title,
        content:body.content,
        user:user
    })
return this.postRespository.save(post)
    }
}
