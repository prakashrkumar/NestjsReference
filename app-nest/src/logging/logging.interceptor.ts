import { CallHandler, ExecutionContext, Injectable, NestInterceptor } from '@nestjs/common';
import { map, Observable, tap } from 'rxjs';

@Injectable()
export class LoggingInterceptor implements NestInterceptor {
  intercept(context: ExecutionContext, next: CallHandler): Observable<any> {
    console.log("Before Controller") ;
  //  const startTime=Date.now();
  //  console.log("Requested started")
  // response ke transform kar skte hai using interceptor
  const request=context.switchToHttp().getRequest();
  console.log(request.method);
  console.log(request.url)
    return next.handle().pipe(
      map((data)=>{
        return {
          success:true,
          data,
        }
      })
    );
  }
}
