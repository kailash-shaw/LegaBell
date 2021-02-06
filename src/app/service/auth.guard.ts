import { Injectable } from '@angular/core';
import { CanActivate, ActivatedRouteSnapshot, RouterStateSnapshot, Router } from '@angular/router';
import { Observable } from 'rxjs';
import {LegalbellService} from './legalbell.service';
import { map } from 'rxjs/operators';

@Injectable({
  providedIn: 'root'
})
export class AuthGuard implements CanActivate {
  userEmail : String;
  constructor(public legalbellService:LegalbellService,public router:Router){

  }
  canActivate(
    next: ActivatedRouteSnapshot,
    state: RouterStateSnapshot): Observable<boolean> | Promise<boolean> | boolean {
    //return true;
    const userinfo = JSON.parse(localStorage.getItem("userInfo"));
    console.log('userInfo', userinfo);
    // this.userEmail = userinfo.email.toLowerCase();
    if(userinfo){
      const body = {
        "orgId": "ORG0000002",
        "currentStatus": "Active",
        "userEmail": userinfo.email.toLowerCase()
        };
        return this.legalbellService.authCheck(body).pipe(map(data=>{
          console.log("data::",data._body);
          data = JSON.parse(data._body);
          if (data.status && data.searchCount === 1) {
            let userId = { "userId": data.respData.userId };
            console.log("userId in auth::",userId);
            return true;
          } else {
            //window.open('/login');
            window.location.href='/login';
            // window.location.href = 'https://mylakerportal.npowered-ai.com/login';
            return false;
         }
        }))
    }else{
    //  console.log('not auth');
      window.location.href='/login';
      //window.open('/login');
      // window.location.href = 'https://mylakerportal.npowered-ai.com/login';
      return false;
    }
  }
}
