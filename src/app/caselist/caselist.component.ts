import { Component, OnInit } from '@angular/core';
import { LegalbellService } from '../service/legalbell.service'
import { ActivatedRoute, RouteReuseStrategy, Router } from '@angular/router';
@Component( {
  selector: 'app-caselist',
  templateUrl: './caselist.component.html',
  styleUrls: ['./caselist.component.css']
} )
export class CaseListComponent implements OnInit {

  userlist=[];
  dataArr: any[]=[];
  saveDisplay='none';
  mydata: any;
  userId: string;
  modalDisplay: boolean=false;

  constructor( private legalbellService: LegalbellService, private router: Router, private route: ActivatedRoute ) { }

  ngOnInit() {
    this.route.paramMap.subscribe( params => {
      this.userId=params.get( 'id' );
    } );
    this.getCaseList( this.userId );
  }
  getCaseList( userid: string ) {
    this.legalbellService.getCaseList( userid ).
      subscribe(
        data => {
          this.userlist=JSON.parse( this.legalbellService.userData._body ).respData;
          console.log( "getCaseList comp res--"+JSON.stringify( this.userlist ) );
        }
      );
  }
  closeSaveModal() {
    console.log( 'closeSaveModal---' );
    this.saveDisplay='none';
  }
  deleteCorfirmation( userid: string ) {
    console.log( "userid to delete::", userid );
    this.userId=userid;
    this.modalDisplay=true;
  }
  deleteData() {
    this.legalbellService.deactivateUser( this.userId ).
      subscribe(
        data => {
          this.mydata=JSON.parse( this.legalbellService.userData._body );
          console.log( "statusCode comp res--"+this.mydata.status );
          if ( this.mydata.status=='200' ) {
            window.alert( "User deactivated successfully." );
            //this.getUserList(); 
            this.router.navigate( ['/userlist'] );
          }
          else {
            window.alert( "User not deactivated successfully." );
          }
        }
      );
    this.closeSaveModal();
  }

  goToPage( pageName: string ) {

    localStorage.setItem( "refresh", 'refresh' );
  }
}
