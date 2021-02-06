import { Component, OnInit } from '@angular/core';
import { Router, ActivatedRoute } from '@angular/router';
import { MessageService } from '../service/message.service';
import { LegalbellService } from '../service/legalbell.service'


import { FormGroup, FormControl, Validators, FormBuilder } from '@angular/forms';




@Component( {
  selector: 'app-login',
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.css']
} )
export class LoginComponent implements OnInit {

  loginUserName: string;
  loginPwd: string;
  emaiid: string;
  mailsent: boolean=true;
  mailid: string;
  phoneno: string;
  firstname: string;
  userType: string='LawyerAdmin';
  userTypeArr: any[]=['Individual', 'Corporate', 'LawyerAdmin', 'LawyerAssociate'];
  loginForm: FormGroup;
  setloginForm: FormGroup;

  loader: boolean;
  loginError: boolean;
  submittedForlogin: boolean=false;
  viewMode: boolean=false;
  mes='';
  mes1='';

  constructor(
    private router: Router,
    private dataService: MessageService,
    private legalService: LegalbellService,


    private fb: FormBuilder,
    private route: ActivatedRoute

  ) { }

  ngOnInit() {


    this.loginForm=this.fb.group( {

      loginUserName: new FormControl( '', [Validators.required] ),

      loginPwd: new FormControl( '', [Validators.required] ),



    } );


    this.setloginForm=this.fb.group( {



    } );



  }


  ValidateEmail( mail ) {
    if ( /^\w+([\.-]?\w+)*@\w+([\.-]?\w+)*(\.\w{2,3})+$/.test( mail ) ) {
      return true;
    } else
      return false;
  }


  loginForward() {

    this.submittedForlogin=true;

    if ( this.loginForm.valid ) {
      let userInfo={};
      this.loader=true;

      let emailReturn=this.ValidateEmail( this.loginForm.value.loginUserName )


      if ( emailReturn ) {

        this.setloginForm=this.fb.group( {

          emailId: new FormControl( '', [Validators.required] ),

          loginPwd: new FormControl( '', [Validators.required] ),



        } );

        this.setloginForm.value.loginPwd=btoa( this.loginForm.value.loginPwd );
        this.setloginForm.value.orgId=this.loginForm.value.orgId;
        this.setloginForm.value.userEmail=this.loginForm.value.loginUserName;

      } else {

        this.setloginForm=this.fb.group( {

          loginUserName: new FormControl( '', [Validators.required] ),

          loginPwd: new FormControl( '', [Validators.required] )


        } );
        this.setloginForm.value.loginPwd=btoa( this.loginForm.value.loginPwd );
        this.setloginForm.value.orgId=this.loginForm.value.orgId;
        this.setloginForm.value.loginUserName=this.loginForm.value.loginUserName;

      }


      this.legalService.login( this.setloginForm.value ).subscribe( ( res: any ) => {

        // this.mes= res.responseMessage;
        let ress: any=JSON.parse( res._body );

        // let userInfo = {"email":this.loginForm.value.userName};
        console.log( "user id in after login ::", ress.respData );

        let profileInfo={
          "profilestatus": ress.respData.profilestatus,
          "usertype": ress.respData.usertype,
          "userIdlogin": ress.respData.userid,
          "emailId": ress.respData.emailId
        };
        localStorage.setItem( 'profileInfo', JSON.stringify( profileInfo ) );


        //this.dataService.sendMessage('privilegeuser', {});
        if ( ress.searchCount==1 ) {

          this.router.navigate( ['/dashboard'] );
        }

        console.log( "responsedata in login::", ress.respData );

        setTimeout( () => {
          this.mes='';
          this.mes1='';
          //this.router.navigate(['/form']);
        }, 2000 );
        this.loader=false;


      }, ( err: any ) => {

        // console.log(err);
        this.loginError=true;
        this.loader=false;
        let erro: any=JSON.parse( err._body );
        //console.log(erro);
        this.mes1=erro.responseMessage;

        this.mes1="Please provide valid Username/Email and password.";

        setTimeout( () => {
          this.mes='';
          this.mes1='';
        }, 2000 );

      } );
      //this.router.navigate(['/userlist']);
    }

  }

  sendMail() {
    console.log( "mail id to sent::", this.mailid );
    this.legalService.forgetPassword( this.mailid ).subscribe( ( res: any ) => {

      // this.mes= res.responseMessage;
      let ress: any=JSON.parse( res._body );
      console.log( ress.responseMessage )
      this.mes=ress.responseMessage;
      this.mes1='';
      this.viewMode=true;
      //this.mailsent = false;
      //window.alert(ress.responseMessage);
    }, ( err: any ) => {
      let erro: any=JSON.parse( err._body );
      this.mes1=erro.responseMessage;
      this.mes='';
      //this.mailsent = false;
      //window.alert(erro.responseMessage);
    } );

  }
  registration() {
    console.log( "mail id to sent::", this.userType );
    if ( this.mailid==''||this.mailid===undefined ) {
      window.alert( "Please give a valid mail id." )
    } else if ( this.firstname==''||this.firstname===undefined ) {
      window.alert( "Please give a valid name." )
    }
    else {
      this.legalService.registration( this.mailid, this.phoneno, this.firstname, this.userType ).subscribe( ( res: any ) => {

        // this.mes= res.responseMessage;
        let ress: any=JSON.parse( res._body );
        console.log( ress.responseMessage );
        let userId={ "userId": ress.respData };
        this.mes=ress.responseMessage;
        this.mes1='';
        this.viewMode=true;
        //this.mailsent = false;
        //window.alert(ress.responseMessage);
      }, ( err: any ) => {
        let erro: any=JSON.parse( err._body );
        this.mes1=erro.responseMessage;
        this.mes='';
        //this.mailsent = false;
        //window.alert(erro.responseMessage);
      } );
    }
  }
  modalclose() {
    this.viewMode=false;
    this.mailid='';
    this.mes='';
    this.mes1='';
    this.firstname='',
      this.phoneno=''
    console.log( "view mode::", this.viewMode );
  }
  chageuser( usertype ) {
    console.log( "userType::", usertype );
    this.userType=usertype;
  }
}