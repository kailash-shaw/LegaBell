import { Component, ViewChild,ElementRef, OnInit } from '@angular/core';
import { Router,NavigationStart, NavigationEnd,
  NavigationCancel, NavigationError, Event } from '@angular/router';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css']
})
export class AppComponent {
  
    // the loading indicator
    showLoadingIndicator = true;
    checkrouter : boolean = false;
    footer : boolean = true;
    sidebar : boolean = true;
    constructor(public router: Router){
    }
    ngOnInit() {
      this.router.events
      .subscribe((event) => {
        if (event instanceof NavigationEnd) {
          if(event.url == '/' || event.url == '/login'||event.url == '/setpassword'){
          //this.footer = ( event.url !== '/login')
          this.footer = false;
            
          }else{
            this.footer = true;
            
          }
          if(event.url.indexOf('/setpassword')>-1||event.url.indexOf('/forgotPassword')>-1){
            this.sidebar = false;
            this.footer = false;
          }else{
            this.footer = true;
            this.sidebar = true;
          }
        }
      });
    }
}
