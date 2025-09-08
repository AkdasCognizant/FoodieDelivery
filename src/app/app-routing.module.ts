import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { CustomerLoginComponent } from './customer-login/customer-login.component';
import { HomeComponent } from './home/home.component';
import { CustomerSignupComponent } from './customer-signup/customer-signup.component';
import { CustomerManagementComponent } from './customer-management/customer-management.component';
import { CommonLoginComponent } from './common-login/common-login.component';
import { CommonSignupComponent } from './common-signup/common-signup.component';
import { CustomerforgotpasswordComponent } from './customerforgotpassword/customerforgotpassword.component';
import { RestaurantsignupComponent } from './restaurantsignup/restaurantsignup.component';

const routes: Routes = [
  { path: '', redirectTo: '/home', pathMatch: 'full' }, //  Default route
  {path: 'customerLogin', component: CustomerLoginComponent},
  {path : 'home', component: HomeComponent},
  {path : 'customerSignup', component : CustomerSignupComponent},
  {path : 'customerManagement', component : CustomerManagementComponent},
  {path : 'commonLogin', component: CommonLoginComponent},
  {path : 'commonSignup', component: CommonSignupComponent},
  {path : 'customerforgot-password', component: CustomerforgotpasswordComponent},
  {path : 'resturantSignup', component: RestaurantsignupComponent}

];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
