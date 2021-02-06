import { Component, OnInit } from '@angular/core';
import { FormGroup, FormControl, Validators, FormBuilder } from '@angular/forms';
import { LegalbellService } from '../service/legalbell.service'
import { ActivatedRoute,Router } from '@angular/router';

import { catchError, map } from 'rxjs/operators';
import { environment } from 'src/environments/environment';
import { MustMatch } from '../pipes/must-match.validator';


@Component({
  selector: 'app-reset-password',
  templateUrl: './reset-password.component.html',
  styleUrls: ['./reset-password.component.css']
})
export class ResetPasswordComponent implements OnInit {

  resetForm: FormGroup;
  loader: boolean;
  loginError: boolean;

  submittedForResetpassword : boolean= false;

  userToken: any;
  mes  ='';
  mes1 ='';
  userEmail: any;

  constructor(
    private fb: FormBuilder,
    private legalbellService: LegalbellService,
    private router: Router,
    private route: ActivatedRoute
  ) {
   

    // this.route.queryParams
    // .subscribe(params => {
    //   console.log("params::",params); 
    //   this.userToken = params.userToken;
    //   this.userEmail= params.userEmail;
    // });


  }

  ngOnInit() {
    this.resetForm = this.fb.group({
     
      userPwd: new FormControl('', [Validators.required]),

      cpassword: new FormControl('', [Validators.required]),

      userPwdOld: new FormControl('', [Validators.required]),

      orgId: new FormControl('ORG0000002', [Validators.required])

     
    },
    {
      validator: MustMatch('userPwd', 'cpassword')
    });
  }

 

  formSubmit() {
    this.submittedForResetpassword= true;
    
    console.log(this.resetForm);
    if (this.resetForm.valid) {
      let userInfo = {};
      this.loader = true;
    
      // this.resetForm.value.userToken= this.userToken;
      // this.resetForm.value.userEmail= this.userEmail;
      this.resetForm.value.userPwd= btoa(this.resetForm.value.userPwd);
      this.resetForm.value.userPwdOld= btoa(this.resetForm.value.userPwdOld);

     

      this.legalbellService.resetPassword( this.resetForm.value ).subscribe((res: any) => {
        let ress:any = JSON.parse(res._body);
        console.log("in reset password:",ress.responseMessage)
        this.mes1 = '';
        this.mes = ress.responseMessage; 
        setTimeout(() => {
         // this.mes = '';
           // this.mes1 = '';
          //this.router.navigate(['/form']);
        }, 2000);
        this.loader = false; 

      
      }, (err: any) => {
        console.log(err);
        let ress:any = JSON.parse(err._body);
        console.log("error in reset password:",ress.responseMessage)
        this.loginError = true;
        this.loader = false;
        this.mes = '';
        this.mes1= ress.responseMessage;
        // this.mes1= "Network connection error";
 
          setTimeout(() => {
          // this.mes = '';
           //this.mes1 = '';
          }, 2000);
 
      });
    } else {
      this.resetForm.get('userPwdOld').markAsTouched();
      this.resetForm.get('userPwd').markAsTouched();
    }
  }
}
