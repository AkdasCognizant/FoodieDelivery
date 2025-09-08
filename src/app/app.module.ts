import { CUSTOM_ELEMENTS_SCHEMA, NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';

import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import { CustomerLoginComponent } from './customer-login/customer-login.component';
import { RouterModule } from '@angular/router';
import { HomeComponent } from './home/home.component';

import { ReactiveFormsModule } from '@angular/forms';
import { CustomerSignupComponent } from './customer-signup/customer-signup.component';
import { CustomerManagementComponent } from './customer-management/customer-management.component';
import { CommonLoginComponent } from './common-login/common-login.component';
import { CommonSignupComponent } from './common-signup/common-signup.component';
import { HttpClientModule } from '@angular/common/http';
import { CustomerforgotpasswordComponent } from './customerforgotpassword/customerforgotpassword.component';
import { RestaurantsignupComponent } from './restaurantsignup/restaurantsignup.component';

@NgModule({
  declarations: [
    AppComponent,
    HomeComponent,
    
    CustomerManagementComponent,

  ],
  imports: [
    BrowserModule,
    AppRoutingModule,
    ReactiveFormsModule,
    HttpClientModule,
    CustomerLoginComponent,
    CustomerSignupComponent,
    RouterModule.forRoot([]),
    CommonLoginComponent,
    CommonSignupComponent,
    CustomerforgotpasswordComponent,
    RestaurantsignupComponent
  ],
  providers: [],
  bootstrap: [AppComponent]
})
export class AppModule { }
