import { Component, OnInit } from '@angular/core';

@Component({
  selector: 'app-dashboard',
  templateUrl: './dashboard.component.html',
  styleUrls: ['./dashboard.component.css']
})
export class DashboardComponent implements OnInit {

  profilestatus : string;

  constructor() { }

  ngOnInit(): void {
    this.profilestatus = localStorage.getItem('profileInfo')?JSON.parse(localStorage.getItem('profileInfo')).profilestatus: null;
    console.log("Profile status in dashboard::",this.profilestatus);
  }

}
