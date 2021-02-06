import { BrowserModule } from '@angular/platform-browser';
import { NgModule } from '@angular/core';
import { HttpModule } from '@angular/http';
import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';

import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { HttpClientModule } from '@angular/common/http';
import { LoginComponent } from './login/login.component';
import { HeaderComponent } from './components/header/header.component';


import { FooterComponent } from './components/footer/footer.component';
import { Routes, RouterModule } from '@angular/router';
import { MainsidebarComponent } from './components/mainsidebar/mainsidebar.component';
import { UserListComponent } from './userlist/userlist.component';
import { CaseListComponent } from './caselist/caselist.component';

import { DataTablesModule } from 'angular-datatables';
import { NgSelectModule } from '@ng-select/ng-select';


import { FeedbackComponent } from './feedback/feedback.component';
import { SafeHtmlPipe } from './pipes/safe-html.pipe';
import { ClientFileComponent } from './client-file/client-file.component';
import { SetPasswordComponent } from './set-password/set-password.component';
import { DashboardComponent } from './dashboard/dashboard.component';
import { ClientProfileComponent } from './client-profile/client-profile.component';
import { LawyerProfileComponent } from './lawyer-profile/lawyer-profile.component';
import { CasecreationComponent } from './casecreation/casecreation.component';
import { TeamcreationComponent } from './teamcreation/teamcreation.component';
import { OwlDateTimeModule, OwlNativeDateTimeModule } from 'ng-pick-datetime';
import { BrowserAnimationsModule } from '@angular/platform-browser/animations';
import { TeamsetupComponent } from './teamsetup/teamsetup.component';
import { FileNamePipe } from './pipes/file-name.pipe';

@NgModule( {
  declarations: [
    AppComponent,
    LoginComponent,
    HeaderComponent,
    FooterComponent,
    MainsidebarComponent,
    UserListComponent,
    FeedbackComponent,
    SafeHtmlPipe,
    ClientFileComponent,
    SetPasswordComponent,
    DashboardComponent,
    ClientProfileComponent,
    LawyerProfileComponent,
    CasecreationComponent,
    CaseListComponent,
    TeamcreationComponent,
    TeamsetupComponent,
    FileNamePipe
  ],
  imports: [
    BrowserModule,
    AppRoutingModule, HttpModule,
    FormsModule, HttpClientModule, ReactiveFormsModule, DataTablesModule,
    BrowserAnimationsModule,
    OwlDateTimeModule,
    OwlNativeDateTimeModule,
    NgSelectModule

  ],
  providers: [],
  bootstrap: [AppComponent]
} )
export class AppModule { }
