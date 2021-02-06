import { Injectable } from '@angular/core';
import { Http, Headers } from '@angular/http';
//import { config } from './../config';
//import { config } from '../';
import { map } from "rxjs/operators";
import { environment } from 'src/environments/environment';
import { Observable } from 'rxjs';
//import {AuthGuard} from './auth.guard';

@Injectable( {
  providedIn: 'root'
} )
export class LegalbellService {

  mainUtterRes: any;
  roleData: any;
  userData: any;
  //Save all data into data base
  saveResponse: any;
  resultShow='Executing function...';


  //userEmail : string = "bluetesl@mail.gvsu.edu";

  constructor( private http: Http ) { }
  config={

    host: 'http://localhost:8087/'

  };

  //get Intent Data
  intentsData: any;
  getIntents( functionDataParam ) {
    console.log( 'Inside services getIntents :'+functionDataParam );

    return this.http.post( environment.api+'qaService/getIntentByFA', {
      fa: functionDataParam
    } ).
      pipe( map( res => { res.json(), this.intentsData=res } ) );
  }
  //get Main utterance
  mainUtterData: any;
  getMainUtterance( functionDataParam ) {
    // functionDataParam = encodeURI(environment.api + 'qaService/getUtterList?fa=' + functionDataParam);
    console.log( 'Inside services functionDataParam :'+functionDataParam );
    return this.http.post( environment.api+'qaService/getUtterList', {
      functionalArea: functionDataParam
    } ).
      pipe( map( res => { res.json(), this.mainUtterData=res } ) );
  }
  //get all questions
  questionRes: any;
  getQuestions( utterData ) {
    console.log( 'Inside services getQuestions :'+utterData );
    let userEmail=localStorage.getItem( 'userInfo' )? JSON.parse( localStorage.getItem( 'userInfo' ) ).email.toLowerCase():null;
    return this.http.post( environment.api+'qaService/getSingleData', {
      pK: utterData,
      userEmail: userEmail
    } ).
      pipe( map( res => { res.json(), this.questionRes=res } ) );
  }

  //get answer
  answerRes: any;
  getAnswer( utterData ) {
    console.log( 'Inside services getAnswer :'+utterData );
    let userEmail=localStorage.getItem( 'userInfo' )? JSON.parse( localStorage.getItem( 'userInfo' ) ).email.toLowerCase():null;

    return this.http.post( environment.api+'qaService/getSingleData', {
      pK: utterData,
      userEmail: userEmail
    } ).
      pipe( map( res => { res.json(), this.answerRes=res } ) );
  }




  saveAllData( payload: any ) {
    console.log( "saveAllData service", payload );
    var json=payload;
    var headers=new Headers();
    headers.append( 'Content-type', 'application/json' );
    return this.http.put( environment.api+'user/updateUserProfile',
      json, {
      headers: headers
    }
    ).pipe( map( res => {
      console.log( "Serv response--"+res );
      res.json(), this.saveResponse=res
    } ) );
  }

  getMainUtteranceList() {
    return this.http.get( environment.api+'qaService/getCompleteNewUtterList' ).
      pipe( map( res => { res.json(), this.mainUtterRes=res } ) );
  }

  saveIntent( payload: any ) {
    console.log( "saveAllIntent service", payload );
    var json=payload;
    var headers=new Headers();
    headers.append( 'Content-type', 'application/json' );
    return this.http.post( environment.api+'qaService/updateIntentDetail',
      json, {
      headers: headers
    }
    ).pipe( map( res => {
      console.log( "Serv response--"+res );
      res.json(), this.saveResponse=res
    } ) );
  }





  saveUserRoleData( payload: any ) {
    console.log( "saveAllData service", payload );
    var json=payload;
    var headers=new Headers();
    headers.append( 'Content-type', 'application/json' );
    return this.http.post( environment.api+'adminService/addUser',
      json, {
      headers: headers
    }
    ).pipe( map( res => {
      console.log( "Serv response--"+res );
      res.json(), this.saveResponse=res
    } ) );
  }

  //get team list
  getTeamList() {

    return this.http.get( environment.api+'user/getTeam', {

    } ).
      pipe( map( res => { res.json(), this.userData=res } ) );
  }

  //get user list
  getUserList() {

    return this.http.get( environment.api+'user/getAllClients', {

    } ).
      pipe( map( res => { res.json(), this.userData=res } ) );
  }

  //get case list of a user
  getCaseList( userId: string ) {

    return this.http.post( environment.api+'user/caseListOfUser', {
      "userId": userId
    } ).
      pipe( map( res => { res.json(), this.userData=res } ) );
  }

  authCheck( body: any ): Observable<any> {

    const url=environment.api+'adminService/checkUserExistance';

    return this.http.post( url, body );

  }






  getfFormdata() {
    return this.http.get( environment.api+'qaService/getStaticText', {

    } ).
      pipe( map( res => { res.json(), this.userData=res } ) );
  }


  lawyerPracticeAreas() {
    return this.http.get( environment.api+'user/getPracticeAreas', {} ).pipe( map( res => {
      let resData=res.json();
      return resData;
    } ) );
  }


  deactivateRole( roleId: string ) {
    let userEmail=localStorage.getItem( 'userInfo' )? JSON.parse( localStorage.getItem( 'userInfo' ) ).email.toLowerCase():null;
    return this.http.post( environment.api+'adminService/deactivateRole', {
      //"orgId":environment.orgId,
      "updatedBy": userEmail,
      "roleId": roleId
    } ).
      pipe( map( res => { res.json(), this.userData=res } ) );
  }

  deactivateUser( userId: string ) {
    let userEmail=localStorage.getItem( 'userInfo' )? JSON.parse( localStorage.getItem( 'userInfo' ) ).email.toLowerCase():null;
    return this.http.post( environment.api+'adminService/deactivateUser', {
      //"orgId":environment.orgId,
      "userEmail": userEmail,
      "userId": userId
    } ).
      pipe( map( res => { res.json(), this.userData=res } ) );
  }

  deactivateAnnouncement( announcementID: string ) {
    let userEmail=localStorage.getItem( 'userInfo' )? JSON.parse( localStorage.getItem( 'userInfo' ) ).email.toLowerCase():null;
    return this.http.post( environment.api+'announcement/deactivate', {
      "deactivatedBy": userEmail,
      "announcementID": announcementID
    } ).
      pipe( map( res => { res.json(), this.userData=res } ) );
  }
  postAllreminderData( body: any ): Observable<any> {

    const url=environment.api+'qaService/updateReminder';
    //const url =  "http://3.84.157.124:8087/qaService/updateReminder";
    return this.http.post( url, body );
  }
  activeAnnouncement( announcementID: string ) {
    let userEmail=localStorage.getItem( 'userInfo' )? JSON.parse( localStorage.getItem( 'userInfo' ) ).email.toLowerCase():null;
    return this.http.post( environment.api+'announcement/reactivate', {
      "reactivatedBy": userEmail,
      "announcementID": announcementID
    } ).
      pipe( map( res => { res.json(), this.userData=res } ) );
  }
  saveFAData( newFa ) {
    console.log( "saveAllData service", newFa );
    let userEmail=localStorage.getItem( 'userInfo' )? JSON.parse( localStorage.getItem( 'userInfo' ) ).email.toLowerCase():null;
    let userId=localStorage.getItem( 'userInfo' )? JSON.parse( localStorage.getItem( 'userIdInfo' ) ).userId:null;
    var json=JSON.stringify( {
      "orgId": "ORG0000002",
      "orgName": "tamuc",
      "funcAreaName": newFa,
      "createdBy": userEmail,
      "userId": userId
    } );
    var headers=new Headers();
    headers.append( 'Content-type', 'application/json' );
    return this.http.post( environment.api+'adminService/saveNewFuncArea',
      json, {
      headers: headers
    }
    ).pipe( map( res => {
      console.log( "Serv response--"+res );
      res.json(), this.saveResponse=res
    } ) );
  }
  setPassword( body1 ): Observable<any> {
    console.log( "body1 in service:", body1 );
    const url=environment.api+'user/updatePassword';

    let body={
      loginPwd: body1.userPwd,
      token: body1.userToken,
      loginUserName: body1.userName
    }
    return this.http.post( url, body );
  }
  resetPassword( body1 ): Observable<any> {
    console.log( "body1 in service:", body1 );
    let userEmail=localStorage.getItem( 'userInfo' )? JSON.parse( localStorage.getItem( 'userInfo' ) ).email.toLowerCase():null;
    const url=environment.api+'adminService/resetPassword';

    let body={
      //"orgId":environment.orgId,
      userEmail: userEmail,
      userPwd: body1.userPwd,
      userPwdOld: body1.userPwdOld
    }
    return this.http.post( url, body );
  }
  login( body1 ): Observable<any> {
    console.log( "login in service::", body1 );
    const url=environment.api+'user/userLogIn';

    return this.http.post( url, body1 );
  }

  forgetPassword( mailid ): Observable<any> {
    console.log( "body1 in service:", mailid );
    const url=environment.api+'adminService/forgetPassword';

    let body={
      //"orgId":environment.orgId,
      userEmail: mailid
    }
    return this.http.post( url, body );
  }

  registration( emailId, phoneNo, firstName, usertype ): Observable<any> {
    console.log( "body1 in registration service:", usertype );
    const url=environment.api+'user/registration';

    let body={
      "emailId": emailId,
      "phoneNo": phoneNo,
      "firstName": firstName,
      "userType": usertype
    }
    console.log( "body1 in registration service:", body );
    return this.http.post( url, body );
  }

  //get getProfileData
  getProfileData( userId: string ) {
    return this.http.post( environment.api+'user/getUser', {
      "userId": userId
    } ).
      pipe( map( res => { res.json(), this.userData=res } ) );
  }



  postLawyerFile( fileToUpload: File, jsonData ): Observable<boolean> {

    var headers=new Headers();

    // headers.append( 'x-tag', '1' );
    const formData: FormData=new FormData();
    formData.append( 'uploadFile', fileToUpload, fileToUpload.name );
    formData.append( 'userId', jsonData.userId );
    formData.append( 'docType', jsonData.docType );

    return this.http.post( environment.api+'user/uploadUserInfo', formData, {
      headers: headers
    } ).pipe( map( res => {
      console.log( "Serv response--"+res );
      return res.json();
    } ) );
  }
}


