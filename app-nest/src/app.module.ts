import { MiddlewareConsumer, Module, RequestMethod } from '@nestjs/common';
import { createObserveModule } from '@nestjs/observe';
import { AppController } from './app.controller.js';
import { AppService } from './app.service.js';
import { ServeStaticModule } from '@nestjs/serve-static';
import { join } from 'path';
import { UsersModule } from './users/users.module.js';
import { ProductsModule } from './products/products.module.js';
import { LoggerMiddleware } from './logger/logger.middleware.js';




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
export class AppModule {
  // middle ware setup
  configure(consumer:MiddlewareConsumer){
    consumer
    .apply(LoggerMiddleware)
    //.forRoutes('*') // sare route per aapply kiya ha if your are apply sapific route then *->replace by hhat routes
   // .forRoutes('products') // only users me apply hona chaiye
  //  .forRoutes({
  //   path:'users',
  //   method:RequestMethod.POST
  //  })


  .forRoutes(
    'users',
    'products'
  )
  }
}
