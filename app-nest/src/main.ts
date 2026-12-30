import { NestFactory } from '@nestjs/core';
import { AppModule, ObserveInstrument } from './app.module.js';
import { ValidationPipe } from '@nestjs/common';
import { HttpExceptionFilter } from './common/filter/http-exception/http-exception.filter.js';
import { AuthGuard } from './auth/auth.guard.js';
import { LoggingInterceptor } from './logging/logging.interceptor.js';

async function bootstrap() {
  const app = await NestFactory.create(AppModule, {
    instrument: ObserveInstrument,
  });
  // Globel level per interceptor logana hai to yaha per logao
  app.useGlobalInterceptors(new LoggingInterceptor)
  // Globel Exception filter
  app.useGlobalFilters(
   new HttpExceptionFilter() 
  )
  // validator & transforme enable
  app.useGlobalPipes(new ValidationPipe({
    whitelist:true,
    forbidNonWhitelisted:true,
    transform:true
  }));
  // Globel setup hoga guard ya likhane per
  // app.useGlobalGuards(
  //   new AuthGuard()
  // )
  await app.listen(process.env.PORT ?? 3000);
}
await bootstrap();
