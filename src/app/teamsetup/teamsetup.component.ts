import { Component, OnInit } from '@angular/core';
import { Router, ActivatedRoute } from '@angular/router';
import { LegalbellService } from '../service/legalbell.service'

@Component({
  selector: 'app-teamsetup',
  templateUrl: './teamsetup.component.html',
  styleUrls: ['./teamsetup.component.css']
})
export class TeamsetupComponent implements OnInit {
  mes = '';
  mes1 = '';
  mailid: string;
  userType : string;
  firstname : string;
  phoneno: string;
  viewMode: boolean = false;
  userlist = [];
  
  constructor(private legalService: LegalbellService) { }

  ngOnInit(): void {
    this.getUserList();
  }
  teamRegistration(){
    console.log("user type in team registration::", this.userType);
    if(this.mailid==''||this.mailid===undefined) {
      window.alert("Please give a valid mail id.")
    }else if(this.firstname==''||this.firstname===undefined){
      window.alert("Please give a valid name.")
    }
    else{
    this.legalService.registration(this.mailid,this.phoneno,this.firstname,this.userType).subscribe((res: any) => {

      // this.mes= res.responseMessage;
      let ress: any = JSON.parse(res._body);
      console.log(ress.responseMessage);
      let userId = { "userId": ress.respData };
      this.mes = ress.responseMessage;
      this.mes1 = '';
      this.viewMode = true;
      this.getUserList();
      //this.mailsent = false;
      //window.alert(ress.responseMessage);
    }, (err: any) => {
      let erro: any = JSON.parse(err._body);
      this.mes1 = erro.responseMessage;
      this.mes = '';
      //this.mailsent = false;
      //window.alert(erro.responseMessage);
    });
   }
  }
  getUserList() {
    this.legalService.getTeamList().
      subscribe(
        data => {
          this.userlist = JSON.parse(this.legalService.userData._body).respData;
          console.log("getTeamList comp res--" + JSON.stringify(this.userlist)); 
        }
      );
  }

  modalclose(){
    //this.viewMode = false;
    this.mailid = '';
    this.mes = '';
    this.mes1 = '';
    this.firstname = '',
    this.phoneno = ''
    console.log("view mode::",this.viewMode);
  }
}
