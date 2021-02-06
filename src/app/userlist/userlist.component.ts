import { Component, OnInit } from '@angular/core';
import { LegalbellService } from '../service/legalbell.service'
import { ActivatedRoute, RouteReuseStrategy, Router } from '@angular/router';
@Component({
  selector: 'app-userlist',
  templateUrl: './userlist.component.html',
  styleUrls: ['./userlist.component.css']
})
export class UserListComponent implements OnInit {
 
  userlist = [];
  dataArr: any[] = [];
  saveDisplay = 'none';
  mydata: any;
  userId:string;
  modalDisplay: boolean = false;
  
  constructor(private legalbellService: LegalbellService,private router: Router) { } 

  ngOnInit() {
    this.getUserList();
  }
  getUserList() {
    this.legalbellService.getUserList().
      subscribe(
        data => {
          this.userlist = JSON.parse(this.legalbellService.userData._body).respData;
          console.log("getUserList comp res--" + JSON.stringify(this.userlist)); 
        }
      );
  }
  closeSaveModal() {
    console.log('closeSaveModal---');
    this.saveDisplay = 'none';
  }
  deleteCorfirmation(userid:string){
    console.log("userid to delete::",userid);
    this.userId = userid;
    this.modalDisplay = true;
  }
  deleteData(){
    this.legalbellService.deactivateUser(this.userId).
        subscribe(
          data => {
            this.mydata = JSON.parse(this.legalbellService.userData._body);
            console.log("statusCode comp res--" + this.mydata.status);
            if (this.mydata.status == '200') {
              window.alert("User deactivated successfully.");
              this.getUserList(); 
              this.router.navigate(['/userlist']);
            }
            else {
              window.alert("User not deactivated successfully.");
            }
          }
        );
    this.closeSaveModal();
  }
}
