import { Module } from '@nestjs/common';
import { PostsService } from './posts.service.js';
import { PostsController } from './posts.controller.js';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Post } from './post.entity.js';
import { User } from '../users/user.entity.js';

@Module({
  imports:[
    TypeOrmModule.forFeature([Post,User])
  ],
  providers: [PostsService],
  controllers: [PostsController]
})
export class PostsModule {}
