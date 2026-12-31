import { CanActivate, ExecutionContext, Injectable, UnauthorizedException } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { Observable } from 'rxjs';

@Injectable()
export class JwtAuthGuard implements CanActivate {
  constructor(private readonly jwtService:JwtService){}
  async canActivate(context: ExecutionContext): Promise<boolean>  {
 // extrat token
    const request=context.switchToHttp().getRequest();
 const authHeader=request.headers.authorization;
 if(!authHeader){
  throw new UnauthorizedException('Token is missing')
 }
 const [scheme,token]=authHeader.split(' ');
 if(scheme !=='Bearer' || !token){
  throw new UnauthorizedException("Invalid auth fromate")
 }
 try{
const payload=await this.jwtService.verifyAsync(token);
request.user=payload;
return true;
 }
 catch{
  throw new UnauthorizedException("Invalid or expired Token")
 }
}

}
