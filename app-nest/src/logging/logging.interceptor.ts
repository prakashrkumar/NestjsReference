import { CallHandler, ExecutionContext, Injectable, NestInterceptor } from '@nestjs/common';
import { Observable, tap } from 'rxjs';

@Injectable()
export class LoggingInterceptor implements NestInterceptor {
  intercept(context: ExecutionContext, next: CallHandler): Observable<any> {
   console.log("Before Controller") ;
   const startTime=Date.now();
   console.log("Requested started")
    return next.handle().pipe(
      //tap ke under jo v logic likha jayega o after controller exicute hoga
      tap(()=>{
        console.log("After controller");
        const endTime=Date.now();

        console.log(`Request Completed in ${endTime-startTime} ms`)
      })
    );
  }
}
