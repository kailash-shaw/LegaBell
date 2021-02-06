import { Component, OnInit } from '@angular/core';
import { Router, ActivatedRoute } from '@angular/router';
import { FormGroup, FormControl, Validators, FormBuilder, FormArray } from '@angular/forms';

import { Http, Headers } from '@angular/http';

import { CaseService } from '../service/case.service';


declare var $: any;
declare var jQuery: any;


@Component( {
  selector: 'app-casecreation',
  templateUrl: './casecreation.component.html',
  styleUrls: ['./casecreation.component.css']
} )
export class CasecreationComponent implements OnInit {


  caseForm: FormGroup;
  hearingDtlVo: FormArray;
  submittedForm: boolean;
  modalDisplay: boolean=false;

  clientName: any=[
    { 'userId': 'U-9566631715569749', 'name': 'RANJOY KUMAR GHOSH' }
  ];

  caseType: any=[
    { 'caseTypeId': '1', 'caseType': 'Case1' },
    { 'caseTypeId': '2', 'caseType': 'Case2' },
    { 'caseTypeId': '3', 'caseType': 'Case3' },
    { 'caseTypeId': '4', 'caseType': 'Case4' }
  ];


  fileToUpload: File=null;
  caseNo: any;
  userId: any;
  docType: any;
  displayCaseDocument='none';

  showMsg: boolean=false;
  mes='';
  mes1='';


  url: any;
  viewMode: boolean=false;
  editMode: boolean=false;
  createMode: boolean=false;
  disabled: boolean=false;
  caseDocList: any=[];
  caseHearingList: any=[];


  constructor( private fb: FormBuilder,
    private CaseService: CaseService,
    private router: Router,
    private route: ActivatedRoute ) { }

  ngOnInit(): void {

    if ( localStorage.getItem( 'refresh' ) ) {
      localStorage.removeItem( "refresh" );
      location.reload();
    };


    var toggler=document.getElementsByClassName( "caret" );
    var i;

    for ( i=0; i<toggler.length; i++ ) {
      toggler[i].addEventListener( "click", function () {
        this.parentElement.querySelector( ".nested" ).classList.toggle( "active" );
        this.classList.toggle( "caret-down" );
      } );
    }

    this.load();

  }


  async load() {
    this.getUserData();

    this.url=this.router.url;
    const caseView=this.url.search( "case-view" );
    const caseEdit=this.url.search( "case-edit" );
    const casecreation=this.url.search( "casecreation" );

    if ( caseView==1 ) {
      this.viewMode=true;
      this.editMode=false;
      this.createMode=false;
    }

    if ( caseEdit==1 ) {
      this.viewMode=false;
      this.editMode=true;
      this.createMode=false;
    }

    if ( casecreation==1 ) {
      this.viewMode=false;
      this.editMode=false;
      this.createMode=true;
    }

    console.log( this.url, this.viewMode, this.editMode, this.createMode );

    this.caseForm=this.fb.group( {

      userId: new FormControl( '', [Validators.required] ),
      caseTitle: new FormControl( '', [Validators.required] ),
      caseType: new FormControl( '', [Validators.required] ),
      caseCourt: new FormControl( '', [Validators.required] ),
      nextDate: new FormControl( '', [Validators.required] ),
      stageOfCase: new FormControl( '', [Validators.required] ),
      statussOfCase: new FormControl( '', [Validators.required] ),
      hearingDtlVo: new FormArray( [] ),

    } );




    if ( !this.viewMode ) { this.t.push( this.newSkill() ); }

    if ( this.viewMode==true||this.editMode==true ) {
      this.displayCaseDocument='block';

      this.route.params.subscribe( params => {
        this.userId=params['userId'];
        this.caseNo=params['caseNo'];
      } );
      // this.caseForm.patchValue( { 'userId': this.userId } );

      await this.viewCaseDetails( this.caseNo );
    }
  }


  // convenience getters for easy access to form fields
  get f() { return this.caseForm.controls; }

  get t() { return this.f.hearingDtlVo as FormArray; }


  newSkill(): FormGroup {
    return this.fb.group( {
      hearingJudje: ['', Validators.required],
      hearingDate: ['', Validators.required],
      hearingOrder: '',
    } )
  }

  addSkills() {
    this.t.push( this.newSkill() );
  }

  removeSkill( i: number ) {
    this.t.removeAt( i );
    // this.hearingDtlVo.removeAt( i );

    this.caseForm.patchValue( { 'nextDate': this.t.value[this.t.length-1].hearingDate } );
  }


  caseCorfirmation() {
    this.submittedForm=true;
    if ( this.caseForm.invalid&&this.hearingDtlVo.invalid ) {
      this.modalDisplay=false;
      return;
    } else {
      this.modalDisplay=true;
    }




    let hearingDate=this.t.value[this.t.length-1].hearingDate;
    if ( hearingDate!='' ) {
      var nextDate=this.nextDateFormate( this.t.value[this.t.length-1].hearingDate );
      this.caseForm.patchValue( { 'nextDate': nextDate } );
    }
  }


  caseSubmit() {
    this.submittedForm=true;
    let formVal=this.caseForm.value;
    console.log( 'caseSubmit', formVal );

    if ( this.caseForm.invalid&&this.hearingDtlVo.invalid ) {
      this.modalDisplay=false;
      return;
    }


    this.userId=formVal.userId;
    formVal.nextDate=this.getFormattedDate( formVal.nextDate );
    formVal.hearingDtlVo=formVal.hearingDtlVo.map( ( p ) => {
      p.hearingDate=this.getFormattedDate( p.hearingDate );
      return p;
    } );

    console.log( 'after map', formVal );

    if ( this.editMode ) {
      formVal.caseNo=this.caseNo;
      this.caseUpdate( formVal );
    } else {
      this.caseCreate( formVal );
    }


  }

  caseCreate( formVal ) {
    this.CaseService.saveCaseData( JSON.stringify( formVal ) ).subscribe( ( data ) => {
      console.log( 'saveCaseData response', data );
      if ( data.responseMessage=='success' ) {
        this.displayCaseDocument='block';
        this.caseNo=data.respData;

        this.mes1='';
        this.showMsg=true;
        this.mes='Case Creation successfully.';

      }
    }, ( err: any ) => {
      console.log( err );
      this.showMsg=true;
      this.mes='';
      this.mes1='Case Creation failed.';

    }, () => {
      // this.modalDisplay = !this.modalDisplay;
    }
    );
  }
  caseUpdate( formVal ) {

    this.CaseService.updateCaseData( JSON.stringify( formVal ) ).subscribe( ( data ) => {
      console.log( 'updateCaseData response', data );
      if ( data.responseMessage=='success' ) {
        this.displayCaseDocument='block';
        this.caseNo=data.respData;


        this.showMsg=true;
        this.mes='Case updated successfully.';

      }
    }, ( err: any ) => {
      console.log( err );
      this.showMsg=true;
      this.mes1='Case update failed.';

    }, () => {
      // this.modalDisplay = !this.modalDisplay;
    }
    );
  }

  onReset() {
    // reset whole form back to initial state
    this.submittedForm=false;
    this.caseForm.reset();
    this.t.clear();
  }

  onClear() {
    // clear errors and reset ticket fields
    this.submittedForm=false;
    this.t.reset();
  }

  OnInput( event: any ) {
    var nextDate=this.nextDateFormate( this.t.value[this.t.length-1].hearingDate );
    this.caseForm.patchValue( { 'nextDate': nextDate } );
  }
  onChange( data ) {
    // alert( "Triggered"+data );
    console.log( "Triggered", data );
    var nextDate=this.nextDateFormate( this.t.value[this.t.length-1].hearingDate );
    this.caseForm.patchValue( { 'nextDate': nextDate } );
  }

  async getUserData() {
    this.CaseService.getUserData().
      subscribe(
        async data => {
          console.log( 'getUserData', this.clientName, );
          this.clientName=await data.respData;
        }
      );
  }


  getFormattedDate( fromDate ) {
    var date=new Date( fromDate );
    const day=date.getDate();
    const month=date.getMonth()+1;
    const year=date.getFullYear();
    return year+'-'+month+'-'+day;

  }
  nextDateFormate( fromDate ) {
    var date=new Date( fromDate );
    const day=date.getDate();
    const month=date.getMonth()+1;
    const year=date.getFullYear();
    return month+'-'+day+'-'+year;

  }


  async viewCaseDetails( formVal ) {
    let data={ caseNo: formVal }

    this.CaseService.caseDetails( JSON.stringify( data ) ).subscribe( async ( data ) => {
      console.log( 'caseDetails response', data );
      if ( data.responseMessage=='success' ) {
        console.log( data.respData );

        this.disabled=true;
        const res=data.respData;

        let userId=res.caseDesc.userId
        this.caseForm.patchValue( { 'userId': userId } );

        let caseTitle=res.caseDesc.caseTitle
        this.caseForm.patchValue( { 'caseTitle': caseTitle } );

        let caseCourt=res.caseDesc.caseCourt
        this.caseForm.patchValue( { 'caseCourt': caseCourt } );
        let caseType=res.caseDesc.caseType
        this.caseForm.patchValue( { 'caseType': caseType } );

        let nextDate=this.nextDateFormate( res.caseDesc.nextDate );
        this.caseForm.patchValue( { 'nextDate': nextDate } );

        let stageOfCase=res.caseDesc.stageOfCase;
        this.caseForm.patchValue( { 'stageOfCase': stageOfCase } );

        let statussOfCase=res.caseDesc.statussOfCase;
        this.caseForm.patchValue( { 'statussOfCase': statussOfCase } );

        this.caseHearingList=res.caseHearingList;

        console.log( 'caseHearingList', this.caseHearingList );


        let caseHearing: any=[];

        if ( res.caseHearingList.length>0 ) {
          this.t.removeAt( 0 );

          await res.caseHearingList.map( ( chrd ) => {
            let dd={
              hearingJudje: chrd.hearingJudje,
              hearingDate: new Date( chrd.hearingDate ),
              hearingOrder: chrd.hearingOrder
            };
            caseHearing.push( dd );
            this.t.push( this.newSkill() );

          } );
          console.log( 'caseHearing', caseHearing );
          this.caseForm.patchValue( { 'hearingDtlVo': caseHearing } );
        }


        /***:--doc type:***/

        console.log( 'caseDocList', this.caseDocList );
        this.caseDocList=await res.caseDocList;

        //console.log( 'docType', this.groupByArrayKey( res.caseDocList, 'docType' ) );

      }
    }, ( err: any ) => {
      console.log( err );
    }, () => {
      // this.modalDisplay = !this.modalDisplay;
    }
    );
  }

  removeDoc( userId, caseNo, docId, docType, Hearing ) {
    let formVal={
      "userId": userId,
      "caseNo": caseNo,
      "docType": docType,
      "docId": docId,
      "docName": Hearing
    };

    console.log( 'removeDoc', formVal );

    this.CaseService.removeDoc( JSON.stringify( formVal ) ).subscribe( ( data ) => {
      console.log( 'postCaseData response', data );
      //alert( data.responseMessage );
      this.showMsg=true;
      this.mes=data.responseMessage;
      this.mes1='';
      this.viewCaseDetails( this.caseNo );


    }, ( err: any ) => {
      console.log( err );
      this.showMsg=true;
      this.mes1='Failed to delete file.';

    }, () => {
      // this.modalDisplay = !this.modalDisplay;
    }
    );
  }


  handleFileInput( files: FileList, type ) {
    this.fileToUpload=files.item( 0 );
    let data={ docType: type, caseNo: this.caseNo, userId: this.userId };
    this.CaseService.postFile( this.fileToUpload, data ).subscribe( data => {
      // alert( 'File upload success.' );
      // location.reload();
      this.showMsg=true;
      this.mes='File upload success.';
      this.mes1='';
      this.viewCaseDetails( this.caseNo );

      // console.log( 'file upload response', data );
      // do something, if upload success
    }, error => {
      console.log( error );
    } );

  }
  historyFileInput( files: FileList, type ) {
    this.fileToUpload=files.item( 0 );

    console.log( 'fie name', this.fileToUpload.name );
    //let data={ docType: type, caseNo: this.caseNo, userId: this.userId };

    /*this.CaseService.postFile( this.fileToUpload, data ).subscribe( data => {
      this.showMsg=true;
      this.mes='File upload success.';
      this.mes1='';
      this.viewCaseDetails( this.caseNo );
    }, error => {
      console.log( error );
    } );*/

  }

}


