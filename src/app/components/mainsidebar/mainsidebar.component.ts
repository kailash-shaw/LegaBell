import { Component, OnInit } from '@angular/core';
import { environment } from 'src/environments/environment';
import { filter } from 'rxjs/operators';
import { Router,NavigationEnd } from '@angular/router';
//import {PharasalsearchComponent} from '../../pharasalsearch/pharasalsearch.component'
import { LegalbellService } from '../../service/legalbell.service';
import { MessageService } from '../../service/message.service';
import { Subscription } from 'rxjs';

@Component({
  selector: 'app-mainsidebar',
  templateUrl: './mainsidebar.component.html',
  styleUrls: ['./mainsidebar.component.css']
})
export class MainsidebarComponent implements OnInit {

  showMenu: boolean = true;
  subscription: Subscription;
  
  isDashboard : boolean = false;
  
  downloadBaseUrl: any;
  profilestatus : string;
  usertype : string;
  loginuserid : string;

  constructor(private router: Router,private LegalbellService: LegalbellService, private dataService: MessageService ) {
    router.events.pipe(
      filter(event => event instanceof NavigationEnd)  
      ).subscribe((event: NavigationEnd) => {
      //console.log("router: ", event.url);
      
      if(event.url == event.urlAfterRedirects){
		
			if(event.url == '/' || event.url == '/login'){
				this.showMenu = false;
			} else {
				this.showMenu = true;
			}
		} else {
			this.showMenu = false;
		}
      
      });
   }
  

  ngOnInit() {
    this.downloadBaseUrl = environment.api;

    // this.subscription = this.dataService.getMessage().subscribe(message => {
    //   console.log("privilegeuser in sidebar")
    //   if (message.event == 'privilegeuser') {
    //     this.getPrivilegeUser('');
    //   }
    // });
    // this.getPrivilegeUser('');
    this.profilestatus = localStorage.getItem('profileInfo')?JSON.parse(localStorage.getItem('profileInfo')).profilestatus: null;
    console.log("Profile status in dashboard::",this.profilestatus);
    this.usertype = localStorage.getItem('profileInfo')?JSON.parse(localStorage.getItem('profileInfo')).usertype: null;
    this.loginuserid = localStorage.getItem('profileInfo')?JSON.parse(localStorage.getItem('profileInfo')).userIdlogin: null;

  }
  
  logout(){
    console.log("remove::");
    localStorage.removeItem("profileInfo");
    window.location.href='/login';
    //window.open('/login');
  }
  
}
