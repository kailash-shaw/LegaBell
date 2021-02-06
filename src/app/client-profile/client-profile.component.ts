import { Component,Input,OnInit } from '@angular/core';
import { LegalbellService } from '../service/legalbell.service'
import {FormArray, FormBuilder, FormControl, FormGroup, Validators} from '@angular/forms';
import { ActivatedRoute,Router } from '@angular/router';
import { IfStmt } from '@angular/compiler';
import { ClientProfileSchema } from '../models/profile.model';
import { Location } from '@angular/common';

@Component({
  selector: 'app-client-profile',
  templateUrl: './client-profile.component.html',
  styleUrls: ['./client-profile.component.css']
})
export class ClientProfileComponent implements OnInit {

  dataArr: ClientProfileSchema;
  myform: FormGroup;
  isSubmitted = false;
  modalDisplay: boolean = false;
  fareaDisplay: boolean = false;
  resultShow: any;
  statusCode: any;
  btnShow: any;
  logResult: any;
  mydata: any;
  btnClciked: any;
  isDisabled : boolean = false;
  userdataArr: any[] = [];
  usertype : string;
  clientType : string;
  userId : string;
  viewMode : boolean;
  
  constructor(private legalbellService: LegalbellService, private router: Router,private route: ActivatedRoute,public fb: FormBuilder,private location: Location) { 
    // this.usertype = localStorage.getItem('profileInfo')?JSON.parse(localStorage.getItem('profileInfo')).usertype: null;
    // console.log("usertype in client profile::",this.usertype);
  
  }
  createForm() {
    //let userId = localStorage.getItem('UserID')?JSON.parse(localStorage.getItem('UserID')).userId: null;
    //console.log("userId in new entry::",userId); 
    this.myform = this.fb.group({
      //functionalAreaName: ['',Validators.required],
      //mainUtterance: new FormControl('',Validators.pattern('^[a-zA-Z0-9 ]+$')),
      emailId: new FormControl(this.dataArr && this.dataArr.emailId ? this.dataArr.emailId: null),
      phoneNo: new FormControl(this.dataArr && this.dataArr.phoneNo ? this.dataArr.phoneNo: null),
      firstName: new FormControl(this.dataArr && this.dataArr.firstName ? this.dataArr.firstName: null),
      lastName: new FormControl(this.dataArr && this.dataArr.lastName ? this.dataArr.lastName: null),
      addressOffice: new FormControl(this.dataArr && this.dataArr.addressOffice ? this.dataArr.addressOffice: null,[Validators.required]),
      addressResidence: new FormControl(this.dataArr && this.dataArr.addressResidence ? this.dataArr.addressResidence: null,[Validators.required]),
      // createdBy: new FormControl(userEmail),
      // userEmail: new FormControl(userEmail),
      userId: new FormControl(this.userId),
      userType: new FormControl(this.usertype),
      profession: new FormControl(this.dataArr && this.dataArr.profession ? this.dataArr.profession: null),
      panNo: new FormControl(this.dataArr && this.dataArr.panNo ? this.dataArr.panNo: null),
      aadharNo: new FormControl(this.dataArr && this.dataArr.aadharNo ? this.dataArr.aadharNo: null),
      linkedinProfileSrc: new FormControl(this.dataArr && this.dataArr.linkedinProfileSrc ? this.dataArr.linkedinProfileSrc: null),
      ccDesignation: new FormControl(this.dataArr && this.dataArr.ccDesignation ? this.dataArr.ccDesignation: null),
      chRegisteredOffice: new FormControl(this.dataArr && this.dataArr.chRegisteredOffice ? this.dataArr.chRegisteredOffice: null),
      chBranchOffice: new FormControl(this.dataArr && this.dataArr.chBranchOffice ? this.dataArr.chBranchOffice: null),
      chWebsite: new FormControl(this.dataArr && this.dataArr.chWebsite ? this.dataArr.chWebsite: null)
     
    })
  }
  ngOnInit() {
    //Get function area on page loading
    this.route.paramMap.subscribe(params => {
      this.userId = params.get('id');
      this.usertype = params.get('id1');
      console.log("userId in route client profile::", this.userId);
      //this.myform.get('userEmail').setValue(this.userEmail);
      if (this.userId != null) {
        this.getProfileData(this.userId);
      }
      if(this.userId ==='view'){
        this.viewMode = true;
        console.log("viewMode:",this.viewMode);
      }else{
        this.createForm();
      }
    });
    this.ngForm();
    //this.getProfileData();
  }
  // convenience getter for easy access to form fields
  get f() { return this.myform.controls; }

  
  //get profile data
  getProfileData(userid:string) {
    this.legalbellService.getProfileData(userid).
      subscribe(
        data => {
          let res = JSON.parse(this.legalbellService.userData._body);
          this.dataArr = JSON.parse(this.legalbellService.userData._body).respData;
    
          console.log("getProfileData comp res--" + res.status);
          if (res.status === 200 && res.searchCount === 1) {
            this.createForm();
          } else {
          this.createForm();
      }
          console.log("getProfileData comp res--" + JSON.stringify(this.dataArr.emailId));
        }
      );
  }
 
  saveAllData() {
    
     this.resultShow = 'Executing function...';
    
     this.legalbellService.saveAllData(JSON.stringify(this.myform.value)).
        subscribe(
          (data) => {
            this.mydata = JSON.parse(this.legalbellService.saveResponse._body);
            // console.log("saveArr comp res--" + this.saveArr);
            console.log("statusCode comp res--" + this.mydata + 'btn clk--' + this.btnClciked);
            //this.logResult = 'The questions and answer for the Intent PrinterEdit are saved in to the database successfuly.The same has been mailed to the adminstrator for modification in skills.';
            if (this.mydata.status == '200') {
              this.resultShow = 'Execution Result : ';
              this.btnShow = '(Details)';
              this.statusCode = "Success";
              this.getProfileData(this.userId);
              
            }
            else {
              this.statusCode = "Fail";
            }
          }, (err: any) => {
            console.log(err);
          }, () => {
            // this.modalDisplay = !this.modalDisplay;
          }
        );
        this.modalDisplay = false;

  }
  ngForm() {
    new FormGroup({
      
    })
  }
  
  //Show output
  resultBtnShow: boolean = false;
  showOutput() {
    this.resultBtnShow = !this.resultBtnShow;
  }
  
  ngSubmit() {
    console.log("form value",this.myform.value);
  }

  saveIntentCorfirmation() {
    console.log('abc', this.myform);
    this.isSubmitted = true;
    this.markFormGroupTouched(this.myform);
    if(!this.myform.valid) {
      alert("Please put the required details");
      // this.myform.get('phrasalArr')['controls'].forEach(element => {
      //   element.get('value').markAsTouched()
      // });
    }else{
      this.modalDisplay = true;
      console.log("modalDisplay::",this.modalDisplay);
      }
    }

  
  abc() {
    console.log(this.myform);
  }

  private markFormGroupTouched(formGroup: FormGroup) {
    (<any>Object).values(formGroup.controls).forEach(control => {
      control.markAsTouched();

      if (control.controls) {
        this.markFormGroupTouched(control);
      }
    });
  }

}
