import { Module } from '@nestjs/common';
import { createObserveModule } from '@nestjs/observe';
import { AppController } from './app.controller.js';
import { AppService } from './app.service.js';
import { ServeStaticModule } from '@nestjs/serve-static';
import { join } from 'path';




export const { ObserveModule, ObserveInstrument } = createObserveModule();

@Module({
  imports: [
  ServeStaticModule.forRoot({
    rootPath:join(import.meta.dirname,'..','public')
  })
 ],
  controllers: [AppController],
  providers: [AppService],
  exports:[]
})
export class AppModule {}
