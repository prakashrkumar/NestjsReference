import { Module } from '@nestjs/common';
import { createObserveModule } from '@nestjs/observe';
import { AppController } from './app.controller.js';
import { AppService } from './app.service.js';
import { ServeStaticModule } from '@nestjs/serve-static';
import { join } from 'path';
import { UsersModule } from './users/users.module.js';
import { ProductsModule } from './products/products.module.js';




export const { ObserveModule, ObserveInstrument } = createObserveModule();

@Module({
  imports: [
  ServeStaticModule.forRoot({
    rootPath:join(import.meta.dirname,'..','public')
  }),
  UsersModule,
  ProductsModule
 ],
  controllers: [AppController],
  providers: [AppService],
  exports:[]
})
export class AppModule {}
