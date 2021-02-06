import { Injectable } from '@angular/core';
import { Http, Headers } from '@angular/http';
//import { config } from './../config';
//import { config } from '../';
import { map } from "rxjs/operators";
import { environment } from 'src/environments/environment';
import { Observable } from 'rxjs';

import { HttpClient, HttpHeaders, HttpResponse } from '@angular/common/http';

const httpOptions={
  headers: new Headers( {
    'Content-Type': 'application/json',
    'x-tag': '1'

  } )
};


@Injectable( {
  providedIn: 'root'
} )
export class CaseService {

  constructor( private http: Http ) { }

  userData: any;
  getUserData() {
    return this.http.get( environment.api+'user/getAllClients', {} ).pipe( map( res => {
      let resData=res.json();
      return resData;
    } ) );
  }


  saveMemberPermission( payload: any ) {
    console.log( "saveAllData service", payload );
    var json=payload;
    var headers=new Headers();
    headers.append( 'Content-type', 'application/json' );
    return this.http.post( environment.api+'case/saveMemberPermission',
      json, {
      headers: headers
    }
    ).pipe( map( res => {
      console.log( "Serv response--"+res );
      return res.json();
    } ) );
  }


  saveCaseData( payload: any ) {
    console.log( "saveAllData service", payload );
    var json=payload;
    var headers=new Headers();
    headers.append( 'Content-type', 'application/json' );
    return this.http.post( environment.api+'user/createCase',
      json, {
      headers: headers
    }
    ).pipe( map( res => {
      console.log( "Serv response--"+res );
      return res.json();
    } ) );
  }
  updateCaseData( payload: any ) {
    console.log( "saveAllData service", payload );
    var json=payload;
    var headers=new Headers();
    headers.append( 'Content-type', 'application/json' );
    return this.http.post( environment.api+'user/updateCase',
      json, {
      headers: headers
    }
    ).pipe( map( res => {
      console.log( "Serv response--"+res );
      return res.json();
    } ) );
  }
  postUploadCaseFile( payload: any ) {
    console.log( "saveAllData service", payload );
    var json=payload;
    var headers=new Headers();
    headers.append( 'Content-type', 'application/json' );
    return this.http.post( environment.api+'user/uploadDoc',
      json, {
      headers: headers
    }
    ).pipe( map( res => {
      console.log( "Serv response--"+res );
      return res.json();
    } ) );
  }
  postFile( fileToUpload: File, jsonData ): Observable<boolean> {

    var headers=new Headers();
    const formData: FormData=new FormData();
    formData.append( 'uploadFile', fileToUpload, fileToUpload.name );

    formData.append( 'userId', jsonData.userId );
    formData.append( 'caseNo', jsonData.caseNo );
    formData.append( 'docType', jsonData.docType );

    return this.http.post( environment.api+'user/uploadDoc', formData, {
      headers: headers
    } ).pipe( map( res => {
      console.log( "Serv response--"+res );
      return res.json();
    } ) );
  }



  caseDetails( payload: any ) {
    console.log( "saveAllData service", payload );
    var json=payload;
    var headers=new Headers();
    headers.append( 'Content-type', 'application/json' );
    return this.http.post( environment.api+'user/caseDetails',
      json, {
      headers: headers
    }
    ).pipe( map( res => {
      console.log( "Serv response--"+res );
      return res.json();
    } ) );
  }


  memberList( payload: any ) {
    console.log( "memberList service", payload );
    var json=payload;

    console.log( payload );
    var headers=new Headers();
    headers.append( 'Content-type', 'application/json' );
    return this.http.post( environment.api+'case/memberList',
      json, {
      headers: headers
    }
    ).pipe( map( res => {
      console.log( "Serv response--"+res );
      return res.json();
    } ) );
  }

  saveConversation( payload: any ) {
    console.log( "saveAllData service", payload );
    var json=payload;
    var headers=new Headers();
    headers.append( 'Content-type', 'application/json' );
    return this.http.post( environment.api+'case/saveConversation',
      json, {
      headers: headers
    }
    ).pipe( map( res => {
      console.log( "Serv response--"+res );
      return res.json();
    } ) );
  }


  conversationList( payload: any ) {
    console.log( "saveAllData service", payload );
    var json=payload;

    console.log( payload );
    var headers=new Headers();
    headers.append( 'Content-type', 'application/json' );
    return this.http.post( environment.api+'case/conversationList',
      json, {
      headers: headers
    }
    ).pipe( map( res => {
      console.log( "Serv response--"+res );
      return res.json();
    } ) );
  }



  getSingleConversation( payload: any ) {
    console.log( "saveAllData service", payload );
    var json=payload;

    console.log( payload );
    var headers=new Headers();
    headers.append( 'Content-type', 'application/json' );
    return this.http.post( environment.api+'case/getSingleConversation',
      json, {
      headers: headers
    }
    ).pipe( map( res => {
      console.log( "Serv response--"+res );
      return res.json();
    } ) );
  }
  deleteSingleConversation( payload: any ) {
    console.log( "saveAllData service", payload );
    var json=payload;

    console.log( payload );
    var headers=new Headers();
    headers.append( 'Content-type', 'application/json' );
    return this.http.post( environment.api+'case/deleteSingleConversation',
      json, {
      headers: headers
    }
    ).pipe( map( res => {
      console.log( "Serv response--"+res );
      return res.json();
    } ) );
  }


  removeDoc( payload: any ) {
    console.log( "saveAllData service", payload );
    var json=payload;
    var headers=new Headers();
    headers.append( 'Content-type', 'application/json' );
    return this.http.post( environment.api+'user/removeDoc',
      json, {
      headers: headers
    }
    ).pipe( map( res => {
      console.log( "Serv response--"+res );
      return res.json();
    } ) );
  }

  groupByArrayKey( array, key ) {
    // Accepts the array and key
    const groupBy=( array, key ) => {
      // Return the end result
      return array.reduce( ( result, currentValue ) => {
        // If an array already present for key, push it to the array. Else create an array and push the object
        ( result[currentValue[key]]=result[currentValue[key]]||[] ).push(
          currentValue
        );
        // Return the current iteration `result` value, this will be taken as next iteration `result` value and accumulate
        return result;
      }, {} ); // empty object is the initial value for result object
    };

    // Group by color as key to the person array
    return groupBy( array, key );
  }
}