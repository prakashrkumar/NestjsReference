import { NestFactory } from '@nestjs/core';
import { AppModule, ObserveInstrument } from './app.module.js';
import { ValidationPipe } from '@nestjs/common';


async function bootstrap() {
  const app = await NestFactory.create(AppModule, {
    instrument: ObserveInstrument,
  });
 app.useGlobalPipes(
  new ValidationPipe({
    whitelist:true,
    transform:true,
    // exta field v aj skte ho
    forbidNonWhitelisted:true
  })
 )
  // acces of frontend
 app.enableCors({
  //origin:"*" // all allow
  
  origin:"http://localhost:5173",
  methods:['GET','POST','PUT','PATCH','DELETE'],
  allowedHeaders:["Content-Type","Authorization"]
 });
  await app.listen(process.env.PORT ?? 3000);
}
await bootstrap();
