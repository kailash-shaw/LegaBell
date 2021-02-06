import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';
import { AuthGuard} from './service/auth.guard';

import { LoginComponent } from './login/login.component';


import { MainsidebarComponent } from './components/mainsidebar/mainsidebar.component';
import { UserListComponent } from './userlist/userlist.component';
import { CaseListComponent } from './caselist/caselist.component';
import { FeedbackComponent } from './feedback/feedback.component';
import { SetPasswordComponent } from './set-password/set-password.component';
import { ClientFileComponent } from './client-file/client-file.component';
import { DashboardComponent } from './dashboard/dashboard.component';
import { ClientProfileComponent } from './client-profile/client-profile.component';
import { LawyerProfileComponent } from './lawyer-profile/lawyer-profile.component';
import { CasecreationComponent } from './casecreation/casecreation.component';
import { TeamcreationComponent } from './teamcreation/teamcreation.component';
import { TeamsetupComponent } from './teamsetup/teamsetup.component';



const routes: Routes = [
  { path: 'mainsidebar', component: MainsidebarComponent},
  
  { path: 'login', component: LoginComponent },
  
  { path: '', redirectTo: '/login', pathMatch: 'full' },
  // { path: '**', redirectTo: '/login' },
  { path: 'userlist', component: UserListComponent},
  { path: 'caselist/:id', component: CaseListComponent},
  { path: 'caselist', component: CaseListComponent},
  { path: 'feedback', component: FeedbackComponent},
  { path: 'clientfile', component: ClientFileComponent},
  { path: 'setpassword', component: SetPasswordComponent}, 
  { path: 'dashboard', component: DashboardComponent}, 
  { path: 'lawyerprofile', component: LawyerProfileComponent}, 
  { path: 'lawyerprofile/:id/:id1', component: LawyerProfileComponent},
  { path: 'lawyerprofile/:id/:id1/:id2', component: LawyerProfileComponent},
  { path: 'clientprofile', component: ClientProfileComponent},
  { path: 'clientprofile/:id/:id1', component: ClientProfileComponent}, 
  { path: 'casecreation', component: CasecreationComponent},
  { path: 'case-view/:userId/:caseNo', component: CasecreationComponent },
  { path: 'case-edit/:userId/:caseNo', component: CasecreationComponent },
  { path: 'teamsetup', component: TeamsetupComponent},
  { path: 'teamcreation', component: TeamcreationComponent}
  
]


@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
