import { Component, Input, OnInit } from '@angular/core';
import { LegalbellService } from '../service/legalbell.service'
import { FormArray, FormBuilder, FormControl, FormGroup, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { IfStmt } from '@angular/compiler';
import { LawyerProfileSchema } from '../models/profile.model';
import { Location } from '@angular/common';

//import { RxwebValidators } from '@rxweb/reactive-form-validators';

@Component( {
  selector: 'app-lawyer-profile',
  templateUrl: './lawyer-profile.component.html',
  styleUrls: ['./lawyer-profile.component.css']
} )
export class LawyerProfileComponent implements OnInit {

  dataArr: LawyerProfileSchema;
  myform: FormGroup;
  isSubmitted=false;
  modalDisplay: boolean=false;
  fareaDisplay: boolean=false;
  resultShow: any;
  statusCode: any;
  btnShow: any;
  logResult: any;
  mydata: any;
  btnClciked: any;
  isDisabled: boolean=false;
  userdataArr: any[]=[];
  usertype: string;
  userId: string;
  viewMode: boolean;


  profilepic: string;
  aadhar: string;
  pan: string;


  practiceArea: any=[];

  constructor( private legalbellService: LegalbellService, private router: Router, private route: ActivatedRoute, public fb: FormBuilder, private location: Location ) {

  }


  compareAccounts=( item, selected ) => {

    console.log( 'compareAccounts', item, selected );
    /*if ( selected.mainArea&&item.mainArea ) {
         return item.mainArea===selected.mainArea;
       }*/
    if ( item.subArea&&selected.subArea ) {
      return item.subArea===selected.subArea;
    }

    return false;
  };

  async lawyerPracticeAreas() {

    this.legalbellService.lawyerPracticeAreas().
      subscribe(
        async data => {
          this.practiceArea=await data.respData;
          console.log( 'practiceArea', this.practiceArea, );
        }
      );
  }

  createForm() {
    console.log( "userType in createForm", this.usertype );
    this.myform=this.fb.group( {
      //mainUtterance: new FormControl('',Validators.pattern('^[a-zA-Z0-9 ]+$')),
      emailId: new FormControl( this.dataArr&&this.dataArr.emailId? this.dataArr.emailId:null ),
      phoneNo: new FormControl( this.dataArr&&this.dataArr.phoneNo? this.dataArr.phoneNo:null ),
      firstName: new FormControl( this.dataArr&&this.dataArr.firstName? this.dataArr.firstName:null ),
      lastName: new FormControl( this.dataArr&&this.dataArr.lastName? this.dataArr.lastName:null ),
      lawyarRegisteredOfficeAddress: new FormControl( this.dataArr&&this.dataArr.lawyarRegisteredOfficeAddress? this.dataArr.lawyarRegisteredOfficeAddress:null, [Validators.required] ),
      lawyarResidenceAddress: new FormControl( this.dataArr&&this.dataArr.lawyarResidenceAddress? this.dataArr.lawyarResidenceAddress:null, [Validators.required] ),
      lawyarChamberAddress: new FormControl( this.dataArr&&this.dataArr.lawyarChamberAddress? this.dataArr.lawyarChamberAddress:null, [Validators.required] ),
      // createdBy: new FormControl(userEmail),
      // userEmail: new FormControl(userEmail),
      userId: new FormControl( this.userId ),
      userType: new FormControl( this.usertype ),
      panNoSrc: new FormControl( this.dataArr&&this.dataArr.panNoSrc? this.dataArr.panNoSrc:null ),
      aadharNoSrc: new FormControl( this.dataArr&&this.dataArr.aadharNoSrc? this.dataArr.aadharNoSrc:null ),
      linkedinProfileSrc: new FormControl( this.dataArr&&this.dataArr.linkedinProfileSrc? this.dataArr.linkedinProfileSrc:null ),
      barCouncilOfIndiaId: new FormControl( this.dataArr&&this.dataArr.barCouncilOfIndiaId? this.dataArr.barCouncilOfIndiaId:null ),
      stateBarCouncilId: new FormControl( this.dataArr&&this.dataArr.stateBarCouncilId? this.dataArr.stateBarCouncilId:null ),
      lawyerBankAccount: new FormControl( this.dataArr&&this.dataArr.lawyerBankAccount? this.dataArr.lawyerBankAccount:null ),
      memberDesignation: new FormControl( this.dataArr&&this.dataArr.memberDesignation? this.dataArr.memberDesignation:null ),
      lawyerBankName: new FormControl( this.dataArr&&this.dataArr.lawyerBankName? this.dataArr.lawyerBankName:null ),
      lawyerBankIfscCode: new FormControl( this.dataArr&&this.dataArr.lawyerBankIfscCode? this.dataArr.lawyerBankIfscCode:null ),
      lawyerBankBranch: new FormControl( this.dataArr&&this.dataArr.lawyerBankBranch? this.dataArr.lawyerBankBranch:null ),
      profilePic: new FormControl( null ),
      adharPic: new FormControl( null ),
      panPic: new FormControl( null ),

      lawyerPracticeAreas: new FormControl( ( this.dataArr&&this.dataArr.lawyerPracticeAreas )? this.dataArr.lawyerPracticeAreas:null ),

    } )
  }
  ngOnInit() {
    //Get function area on page loading
    this.route.paramMap.subscribe( params => {
      this.userId=params.get( 'id' );
      let userTypepar=params.get( 'id1' );
      let viewmode=params.get( 'id2' );
      console.log( "userId in lawyer profile::", this.userId );
      console.log( "userType in lawyer profile::", userTypepar );
      console.log( "viewmode in lawyer profile::", viewmode );

      if ( userTypepar!=null&&userTypepar=='lawyerassociate'||userTypepar=='lawyeroffcouncil' ) {
        this.usertype=userTypepar;
        //this.createForm();
      } else {
        this.usertype=localStorage.getItem( 'profileInfo' )? JSON.parse( localStorage.getItem( 'profileInfo' ) ).usertype:null;
        console.log( "usertype in seesion::", this.usertype );
      }
      if ( viewmode=='view' ) {
        this.viewMode=true;
        console.log( "viewMode:", this.viewMode );
      }

      if ( this.userId!=null ) {
        this.getProfileData( this.userId );
      } else {
        let userId=localStorage.getItem( 'profileInfo' )? JSON.parse( localStorage.getItem( 'profileInfo' ) ).userIdlogin:null;
        this.userId=userId;
        this.getProfileData( userId );
      }

    } );
    this.ngForm();

    this.lawyerPracticeAreas();

  }
  // convenience getter for easy access to form fields
  get f() { return this.myform.controls; }


  //get profile data
  getProfileData( userid: string ) {
    console.log( "userId in getProfileData::", userid );
    this.legalbellService.getProfileData( userid ).
      subscribe(
        data => {
          let res=JSON.parse( this.legalbellService.userData._body );
          this.dataArr=JSON.parse( this.legalbellService.userData._body ).respData;

          // console.log( 'sdssdsd', this.dataArr.profilePicSrc );
          if ( res.status===200&&res.searchCount===1 ) {


            this.createForm();
            //let lawyerPracticeAreas_val=( this.dataArr&&this.dataArr.lawyerPracticeAreas )? this.dataArr.lawyerPracticeAreas:null;
            // this.myform.patchValue( { 'lawyerPracticeAreas': lawyerPracticeAreas_val } );
          }
          //this.createForm();
          console.log( "getProfileData comp res--"+JSON.stringify( this.dataArr.emailId ) );
        }
      );
  }


  handleFileInput( files: FileList, type ) {
    let data={ docType: type, userId: this.userId };

    console.log( 'data', data );
    this.legalbellService.postLawyerFile( files.item( 0 ), data ).subscribe( ( fData ) => {
      if ( this.userId!=null ) {
        this.getProfileData( this.userId );
      } else {
        let userId=localStorage.getItem( 'profileInfo' )? JSON.parse( localStorage.getItem( 'profileInfo' ) ).userIdlogin:null;
        this.userId=userId;
        this.getProfileData( userId );
      }

    }, error => {
      console.log( error );
    } );

  }


  saveAllData() {

    this.resultShow='Executing function...';


    console.log( this.myform.value );

    this.legalbellService.saveAllData( JSON.stringify( this.myform.value ) ).subscribe( ( data ) => {
      this.mydata=JSON.parse( this.legalbellService.saveResponse._body );
      // console.log("saveArr comp res--" + this.saveArr);
      console.log( "statusCode comp res--"+this.mydata+'btn clk--'+this.btnClciked );
      //this.logResult = 'The questions and answer for the Intent PrinterEdit are saved in to the database successfuly.The same has been mailed to the adminstrator for modification in skills.';
      if ( this.mydata.status=='200' ) {
        this.resultShow='Execution Result : ';
        this.btnShow='(Details)';
        this.statusCode="Success";
        // this.getProfileData( "" );

        if ( this.userId!=null ) {
          this.getProfileData( this.userId );
        } else {
          let userId=localStorage.getItem( 'profileInfo' )? JSON.parse( localStorage.getItem( 'profileInfo' ) ).userIdlogin:null;
          this.userId=userId;
          this.getProfileData( userId );
        }



        var existing=localStorage.getItem( 'profileInfo' );

        // If no existing data, create an array
        // Otherwise, convert the localStorage string to an array
        existing=existing? JSON.parse( existing ):{};

        // Add new data to localStorage Array
        existing['profilestatus']='Y';

        // Save back to localStorage
        localStorage.setItem( 'profileInfo', JSON.stringify( existing ) );
        setTimeout( () => {
          location.reload();
        }, 2000 );
      }
      else {
        this.statusCode="Fail";
      }
    }, ( err: any ) => {
      console.log( err );
    }, () => {
      // this.modalDisplay = !this.modalDisplay;
    }
    );
    this.modalDisplay=false;

  }
  ngForm() {
    new FormGroup( {

    } )
  }

  //Show output
  resultBtnShow: boolean=false;
  showOutput() {
    this.resultBtnShow=!this.resultBtnShow;
  }

  ngSubmit() {
    console.log( "form value", this.myform.value );
  }

  saveIntentCorfirmation() {
    console.log( 'abc', this.myform );
    this.isSubmitted=true;
    this.markFormGroupTouched( this.myform );
    if ( !this.myform.valid ) {
      alert( "Please put the required details" );
      // this.myform.get('phrasalArr')['controls'].forEach(element => {
      //   element.get('value').markAsTouched()
      // });
    } else {
      this.modalDisplay=true;
      console.log( "modalDisplay::", this.modalDisplay );
      //return;
    }
  }


  abc() {
    console.log( this.myform );
  }

  private markFormGroupTouched( formGroup: FormGroup ) {
    ( <any>Object ).values( formGroup.controls ).forEach( control => {
      control.markAsTouched();

      if ( control.controls ) {
        this.markFormGroupTouched( control );
      }
    } );
  }
}
