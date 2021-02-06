import { Component, OnInit, ViewChild } from '@angular/core';
import { Router, ActivatedRoute } from '@angular/router';
import { FormGroup, FormControl, Validators, FormBuilder, FormArray } from '@angular/forms';

import { Http, Headers } from '@angular/http';

import { CaseService } from '../service/case.service';

import { Subject } from 'rxjs';

declare var $: any;
declare var jQuery: any;

import { HttpClient, HttpResponse } from '@angular/common/http';

import { DataTableDirective } from 'angular-datatables';



@Component( {
  selector: 'app-casecreation',
  templateUrl: './casecreation.component.html',
  styleUrls: ['./casecreation.component.css']
} )
export class CasecreationComponent implements OnInit {
  @ViewChild( DataTableDirective, { static: false } )
  dtElement: DataTableDirective;

  assignTeamForm: FormGroup;
  TeamForm: FormArray;

  assignTeamEditForm: FormGroup;
  TeamEditForm: FormArray;

  insChatForm: FormGroup;
  caseForm: FormGroup;
  hearingDtlVo: FormArray;
  submittedForm: boolean;
  subInsChatForm: boolean=false;
  subAssignTeamForm: boolean=false;
  modalDisplay: boolean=false;
  insFormModal: boolean=false;

  clientName: any=[
    { 'userId': 'U-9566631715569749', 'name': 'RANJOY KUMAR GHOSH' }
  ];

  caseType: any=[
    { 'caseTypeId': '1', 'caseType': 'Case1' },
    { 'caseTypeId': '2', 'caseType': 'Case2' },
    { 'caseTypeId': '3', 'caseType': 'Case3' },
    { 'caseTypeId': '4', 'caseType': 'Case4' }
  ];

  insMsgChatType: any=[
    { 'msgTypeId': 'query', 'caseType': 'Query' },
    { 'msgTypeId': 'suggestions', 'caseType': 'Suggestions' }
  ];

  memberName: any=[
    { 'clientUserId': '1', 'clientName': 'User1' },
    { 'clientUserId': '2', 'clientName': 'User2' }
  ];

  memberUser: any=[
    { 'userId': '1', 'userName': 'User1' },
    { 'userId': '2', 'userName': 'User2' }
  ];


  fileToUpload: File=null;
  caseNo: any;
  userId: any;
  docType: any;
  displayCaseDocument='none';

  showMsg: boolean=false;
  mes='';
  mes1='';


  insChatId: any;

  url: any;
  btnSppiner: boolean=false;
  viewMode: boolean=false;
  editMode: boolean=false;
  createMode: boolean=false;
  disabled: boolean=false;
  caseDocList: any=[];
  caseHearingList: any=[];
  conversationList: any=[];
  memberList: any=[];
  assignTeamList: any=[];




  dtOptions: DataTables.Settings={};
  dtTrigger: Subject<any>=new Subject();

  teamDtOptions: DataTables.Settings={};
  teamTrigger: Subject<any>=new Subject();

  subTabVal: any=[];
  activeTabName: any='';

  constructor( private fb: FormBuilder,
    private CaseService: CaseService,
    private router: Router,
    private route: ActivatedRoute, private http: HttpClient ) { }

  ngOnInit(): void {



    localStorage.setItem( "dtTrigger", "dtTrigger" );
    localStorage.setItem( "teamTrigger", "teamTrigger" );

    if ( localStorage.getItem( 'refresh' ) ) {
      localStorage.removeItem( "refresh" );
      location.reload();
    };

    /**:- for file dropdown  -:**/
    var toggler=document.getElementsByClassName( "caret" );
    var i;
    for ( i=0; i<toggler.length; i++ ) {
      toggler[i].addEventListener( "click", function () {
        this.parentElement.querySelector( ".nested" ).classList.toggle( "active" );
        this.classList.toggle( "caret-down" );
      } );
    }



    /**:- for active tab   -:**/
    $( '.nav-tabs a' ).on( 'shown.bs.tab', function ( event ) {
      var x=$( event.target ).data( 'url' );
      localStorage.setItem( 'activeTab', x.toLowerCase() );
      console.log( x )
    } );
    
    var tabName=localStorage.getItem( 'activeTab' );
    this.activeTabName=tabName;
    if ( tabName ) {
      $( '.nav-tabs a[href="#'+tabName+'"]' ).tab( 'show' );
    } else {
      this.activeTabName='tab_1';
      $( '.nav-tabs a:first' ).tab( 'show' );
    }


    this.load();

  }

  ngOnDestroy(): void {
    // Do not forget to unsubscribe the event
    this.dtTrigger.unsubscribe();
    this.teamTrigger.unsubscribe();
  }

  async load() {
    this.dtOptions={
      pagingType: 'full_numbers',
      pageLength: 10,
      dom: 'lfBrtip',
    };
    this.teamDtOptions={
      ordering: false,
      searching: false,
      lengthMenu: [[10, 25, 50, -1], [10, 25, 50, "All"]],
      pagingType: 'full_numbers',
      pageLength: 10,
      dom: 'lfBrtip'
    };



    this.getUserData();

    this.url=this.router.url;
    const caseView=this.url.search( "case-view" );
    const caseEdit=this.url.search( "case-edit" );
    const casecreation=this.url.search( "casecreation" );
    //alert( this.url );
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


    this.insChatForm=this.fb.group( {
      toUser: new FormControl( '', [Validators.required] ),
      msgType: new FormControl( '', [Validators.required] ),
      msgContent: new FormControl( '', [Validators.required] )
    } );

    this.assignTeamForm=this.fb.group( {
      TeamForms: this.fb.array( [] ),
    } )

    this.assignTeamEditForm=this.fb.group( {
      TeamEditForms: this.fb.array( [] ),
    } )

    if ( !this.viewMode ) { this.t.push( this.newSkill() ); }


    if ( this.viewMode==true||this.editMode==true ) {
      this.displayCaseDocument='block';

      this.route.params.subscribe( params => {
        this.userId=params['userId'];
        this.caseNo=params['caseNo'];
      } );
      // this.caseForm.patchValue( { 'userId': this.userId } );

      await this.viewCaseDetails( this.caseNo );


      let submitedTab: any={ 'tab_1': true, 'tab_2': true, 'tab_3': true, 'tab_4': true, 'tab_5': true };
      let initTabVal=JSON.parse( localStorage.getItem( 'submitedTab' ) );
      if ( !initTabVal ) {
        localStorage.setItem( 'submitedTab', JSON.stringify( submitedTab ) );
      }

    } else {
      let submitedTab: any={ 'tab_1': false, 'tab_2': false, 'tab_3': false, 'tab_4': false, 'tab_5': false };
      let initTabVal=JSON.parse( localStorage.getItem( 'submitedTab' ) );
      if ( !initTabVal ) {
        localStorage.setItem( 'submitedTab', JSON.stringify( submitedTab ) );
      }

    }
    this.subTabVal=JSON.parse( localStorage.getItem( 'submitedTab' ) );






    this.TeamForms().push( this.newTeams() );
    // this.teamPermissions( 0 ).push( this.newPermission() );
    // this.teamPermissions( 0 ).push( this.newPermission() );
    this.prmissionVal( 0 );
    //this.assignTeamList();

    // this.assignTeamEditList();
  }

  openNextTab( tab_name='tab_1' ) {

    if ( tab_name=='tab_1' ) {
      let submitedTab: any={ 'tab_1': true, 'tab_2': false, 'tab_3': false, 'tab_4': false, 'tab_5': false };
      localStorage.setItem( 'submitedTab', JSON.stringify( submitedTab ) );
    } else if ( tab_name=='tab_2' ) {
      let submitedTab: any={ 'tab_1': true, 'tab_2': true, 'tab_3': false, 'tab_4': false, 'tab_5': false };
      localStorage.setItem( 'submitedTab', JSON.stringify( submitedTab ) );

    } else if ( tab_name=='tab_3' ) {
      let submitedTab: any={ 'tab_1': true, 'tab_2': true, 'tab_3': true, 'tab_4': false, 'tab_5': false };
      localStorage.setItem( 'submitedTab', JSON.stringify( submitedTab ) );
    } else if ( tab_name=='tab_4' ) {
      let submitedTab: any={ 'tab_1': true, 'tab_2': true, 'tab_3': true, 'tab_4': true, 'tab_5': false };
      localStorage.setItem( 'submitedTab', JSON.stringify( submitedTab ) );
    }



    this.subTabVal=JSON.parse( localStorage.getItem( 'submitedTab' ) );

    localStorage.setItem( 'activeTab', tab_name )
    var tabName=localStorage.getItem( 'activeTab' );
    $( '.nav-tabs a[href="#'+tabName+'"]' ).tab( 'show' );

    /* if ( this.createMode==true ) {
       localStorage.setItem( 'activeTab', tab_name )
       $( '.nav li.active' ).next( 'li' ).removeClass( 'disabled' );
       $( '.nav li.active' ).next( 'li' ).find( 'a' ).attr( "data-toggle", "tab" )
       $( '.nav li.active' ).next( 'li' ).find( 'a' ).attr( "href", "#tab_2" )
 
       var tabName=localStorage.getItem( 'activeTab' );
       $( '.nav-tabs a[href="#'+tabName+'"]' ).tab( 'show' );
 
       if ( tabName ) {
         $( '.nav li.active' ).prev( 'li' ).addClass( 'submitted' );
       }
 
     }*/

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
    this.openNextTab( 'tab_3' );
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


  postInsChat() {
    this.subInsChatForm=true;
    let formVal=this.insChatForm.value;


    formVal.toUserEmailId=this.clientName[formVal.toUser].emailId;
    formVal.toUserId=this.clientName[formVal.toUser].userId;
    let userData: any=JSON.parse( localStorage.getItem( 'profileInfo' ) );

    formVal.caseNo=this.caseNo;


    formVal.fromUserEmailId=userData.emailId;
    formVal.fromUserId=userData.userIdlogin;

    if ( this.insChatId!=''||this.insChatId!=null ) {
      formVal.id=this.insChatId;
    }
    delete formVal.toUser;
    console.log( 'insChatForm', formVal );

    if ( this.insChatForm.invalid ) {
      return;
    }


    //this.insChatBoxTriggerRender();
    this.CaseService.saveConversation( JSON.stringify( formVal ) ).subscribe( ( data ) => {
      console.log( 'saveCaseData response', data );
      if ( data.responseMessage=='success' ) {
        this.insFormModal=false;
        $( "#myModal" ).modal( "hide" );

        this.mes1='';
        this.showMsg=true;
        this.mes='Conversation added successfully.';

        this.insChatBoxList();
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

  deleteSingleConversation( ins_id ) {
    this.CaseService.deleteSingleConversation( JSON.stringify( { id: ins_id } ) ).subscribe( ( data ) => {
      console.log( 'saveCaseData response', data );
      if ( data.responseMessage=='success' ) {

        //$( "#myModal" ).modal( "hide" );

        this.mes1='';
        this.showMsg=true;
        this.mes='Conversation deleted successfully.';
        this.insChatBoxList();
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


  displayInsFormModal( ins_id=null ) {
    this.insFormModal=true;

    // $( "#myModal" ).modal( "show" );
    this.insChatId=ins_id;

    if ( ins_id!=null ) {
      let case_no=this.caseNo;
      this.CaseService.getSingleConversation( { id: ins_id } ).
        subscribe(
          async data => {

            let res=await data.respData;
            console.log( 'getSingleConversation', res, );

            let toUserId=res.toUserId;
            var index=this.clientName.findIndex( p => p.userId==toUserId );
            this.insChatForm.patchValue( { 'toUser': index } );

            let msgType=res.msgType;
            this.insChatForm.patchValue( { 'msgType': msgType } );

            let msgContent=res.msgContent;
            this.insChatForm.patchValue( { 'msgContent': msgContent } );

          }
        );
    } else {
      this.insChatForm.patchValue( { 'toUser': null } );
      this.insChatForm.patchValue( { 'msgType': null } );
      this.insChatForm.patchValue( { 'msgContent': null } );
    }
  }

  async insChatBoxList() {

    let case_no=this.caseNo;
    this.CaseService.conversationList( { caseNo: case_no } ).subscribe( async data => {

      console.log( 'conversationList', data.respData );
      this.conversationList=await data.respData.map( ( currentValue, index, arr ) => {
        currentValue.sl=index+1;
        return currentValue;
      } );

      if ( localStorage.getItem( 'dtTrigger' ) ) {
        this.dtTrigger.next();
        localStorage.removeItem( 'dtTrigger' )
      };


    }
    );
  }

  privilegemyModal( index, status="show" ) {
    if ( status=='hide' ) {
      $( '#privilegemyModal'+index ).modal( 'hide' );
    } else {
      $( '#privilegemyModal'+index ).modal( 'show' );
    }
  }
  privilegemyEditModal( index, status="show" ) {
    if ( status=='hide' ) {
      $( '#privilegemyEditModal'+index ).modal( 'hide' );
    } else {
      $( '#privilegemyEditModal'+index ).modal( 'show' );
    }
  }

  // TeamForm

  TeamForms(): FormArray {
    return this.assignTeamForm.get( "TeamForms" ) as FormArray
  }

  newTeams(): FormGroup {
    return this.fb.group( {
      memberUserId: [''],
      clientUserId: [''],
      caseNo: this.caseNo,
      permission: this.fb.array( [] )
    } )
  }


  addTeam( teamIndex ) {
    console.log( "Adding a team", teamIndex );
    this.TeamForms().push( this.newTeams() );
    this.prmissionVal( teamIndex+1 );
  }

  removeTeam( teamIndex: number ) {
    console.log( "removing a team", teamIndex );
    this.TeamForms().removeAt( teamIndex );
  }

  teamPermissions( teamIndex: number ): FormArray {
    return this.TeamForms().at( teamIndex ).get( "permission" ) as FormArray
  }



  newPermission(): FormGroup {
    return this.fb.group( {
      id: null,
      folderName: '',
      delete: false,
      view: false,
      upload: false,
    } )
  }


  async prmissionVal( empIndex=0 ) {
    let per_val: any=[{
      id: null,
      folderName: 'financial',
      delete: false,
      view: false,
      upload: false,
    }, {
      id: null,
      folderName: 'casefolder',
      delete: false,
      view: false,
      upload: false,
    }];
    let permis: any=[];

    await per_val.map( ( chrd, index ) => {
      permis.push( chrd );
      this.teamPermissions( empIndex ).push( this.newPermission() );
    } );

    ( this.assignTeamForm.get( 'TeamForms' ) as FormArray ).at( empIndex ).get( 'permission' ).patchValue( permis );
    //this.assignTeamForm.patchValue( { 'permission': permis } );
    // ( this.assignTeamForm.get( 'TeamForms' ) as FormArray ).at( 0 ).get( 'permission' ).patchValue( { 'permission': permis } );


    /*( ( this.assignTeamForm.get( 'TeamForms' ) as FormArray )
      .at( 0 ).get( 'permission' ) as FormArray )
      .at( 0 ).get( "folderName" ).patchValue( 'financial' );
    ( ( this.assignTeamForm.get( 'TeamForms' ) as FormArray )
      .at( 0 ).get( 'permission' ) as FormArray )
      .at( 0 ).get( "delete" ).patchValue( false );
    ( ( this.assignTeamForm.get( 'TeamForms' ) as FormArray )
      .at( 0 ).get( 'permission' ) as FormArray )
      .at( 0 ).get( "view" ).patchValue( false );
    ( ( this.assignTeamForm.get( 'TeamForms' ) as FormArray )
      .at( 0 ).get( 'permission' ) as FormArray )
      .at( 0 ).get( "update" ).patchValue( false );


    ( ( this.assignTeamForm.get( 'TeamForms' ) as FormArray )
      .at( 1 ).get( 'permission' ) as FormArray )
      .at( 1 ).get( "folderName" ).patchValue( 'casefolder' );
    ( ( this.assignTeamForm.get( 'TeamForms' ) as FormArray )
      .at( 1 ).get( 'permission' ) as FormArray )
      .at( 1 ).get( "delete" ).patchValue( false );
    ( ( this.assignTeamForm.get( 'TeamForms' ) as FormArray )
      .at( 1 ).get( 'permission' ) as FormArray )
      .at( 1 ).get( "view" ).patchValue( false );
    ( ( this.assignTeamForm.get( 'TeamForms' ) as FormArray )
      .at( 1 ).get( 'permission' ) as FormArray )
      .at( 1 ).get( "update" ).patchValue( false );*/

    // folderName: 'financial',

  }

  addTeamPermission( empIndex: number ) {
    this.teamPermissions( empIndex ).push( this.newPermission() );
  }


  removeTeamPermission( empIndex: number, permissionIndex: number ) {
    this.teamPermissions( empIndex ).removeAt( permissionIndex );
  }

  async editTeam( teamIndex ) {
    console.log( "editTeam", teamIndex );

    let tl: any=this.assignTeamList;
    this.assignTeamList=await tl.map( ( p, i ) => {
      if ( i==teamIndex ) {
        p.disabled=false;
      }
      // else {
      //   p.disabled=true;
      // }
      return p;
    } );
    // this.TeamForms().push( this.newTeams() );
  }

  /****:- listing edit section -:****/

  TeamListingEditForms(): FormArray {
    return this.assignTeamEditForm.get( "TeamEditForms" ) as FormArray
  }

  newTeamListingEditForm(): FormGroup {
    return this.fb.group( {
      memberUserId: ['', Validators.required],
      clientUserId: ['', Validators.required],
      caseNo: this.caseNo,
      permission: this.fb.array( [] )
    } )
  }

  teamListingEditFormPermissions( teamIndex: number ): FormArray {
    return this.TeamListingEditForms().at( teamIndex ).get( "permission" ) as FormArray
  }

  newListingEditFormPermission(): FormGroup {
    return this.fb.group( {
      id: null,
      folderName: '',
      delete: false,
      view: false,
      upload: false,
    } )
  }




  assignTeamSubmit() {
    this.subAssignTeamForm=true;

    let formVal=this.assignTeamForm.value;
    let formValEdit=this.assignTeamEditForm.value;


    console.log( 'assignTeamForm', formVal );
    console.log( 'assignTeamEditForm', formValEdit );


    console.log( 'assignTeamForm', formVal.TeamForms );
    console.log( 'TeamEditForms', formValEdit.TeamEditForms );

    let mergeData: any=[...formVal.TeamForms, ...formValEdit.TeamEditForms,];
    console.log( 'mergeData', mergeData );


    if ( this.assignTeamForm.invalid ) {
      return;
    }
    this.btnSppiner=true;

    this.CaseService.saveMemberPermission( JSON.stringify( mergeData ) ).subscribe( ( data ) => {
      console.log( 'saveMemberPermission response', data );
      if ( data.responseMessage=='success' ) {
        this.displayCaseDocument='block';

        this.assignTeamEditList();

        this.openNextTab( 'tab_4' );

        this.mes1='';
        this.showMsg=true;
        this.mes='Case Creation successfully.';
        this.btnSppiner=false;

      }
    }, ( err: any ) => {
      console.log( err );
      this.showMsg=true;
      this.mes='';
      this.mes1='Case Creation failed.';

    }, () => {
      // this.modalDisplay = !this.modalDisplay;
    } );


  }

  async assignTeamEditList() {

    const arr=<FormArray>this.assignTeamEditForm.controls.TeamEditForms;
    arr.controls=[];

    let case_no=this.caseNo;
    this.CaseService.memberList( { caseNo: case_no } ).subscribe( async data => {

      console.log( 'assignTeamList', data.respData );
      let list=await data.respData;
      if ( list.length>0 ) {

        await list.map( ( currentValue, index, arr ) => {
          currentValue.disabled=true;
          this.TeamListingEditForms().push( this.newTeamListingEditForm() );

          currentValue.permission.map( async () => {
            await this.teamListingEditFormPermissions( index ).push( this.newListingEditFormPermission() )
          } );

          return currentValue;
        } );

        setTimeout( () => {
          ( this.assignTeamEditForm.get( 'TeamEditForms' ) as FormArray ).patchValue( list )
        }, 1000 );



      }
      this.assignTeamList=list;
      console.log( 'this.assignTeamList', this.assignTeamList );

      // ( this.assignTeamForm.get( 'TeamForms' ) as FormArray ).at( index ).get( 'permission' ).patchValue( permis );

      // this.teamPermissions( teamIndex+1 ).push( this.newPermission() );

      if ( localStorage.getItem( 'teamTrigger' ) ) {
        setTimeout( () => {
          this.teamTrigger.next();
        }, 1000 );
        localStorage.removeItem( 'teamTrigger' )
      };


    }
    );
  }
  teamTriggerRender(): void {
    this.dtElement.dtInstance.then( ( dtInstance: DataTables.Api ) => {
      // Destroy the table first
      dtInstance.destroy();
      // Call the dtTrigger to rerender again

      this.dtTrigger.next();
    } );
  }

}
