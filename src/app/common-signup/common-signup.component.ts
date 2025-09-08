import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormGroup, FormBuilder, Validators, ReactiveFormsModule } from '@angular/forms';
import { Route, Router, RouterModule } from '@angular/router';

@Component({
  selector: 'app-common-signup',
  standalone: true,
  templateUrl: './common-signup.component.html',
  styleUrl: './common-signup.component.css',
  imports: [
    CommonModule,           // ✅ Enables *ngIf, ngClass, etc.
    ReactiveFormsModule,
    RouterModule]
})
export class CommonSignupComponent {

  signupForm: FormGroup;

  constructor(private fb: FormBuilder, private router: Router) {
    this.signupForm = this.fb.group({
      name: ['', [Validators.required, Validators.minLength(2)]],
      email: ['', [Validators.required, Validators.email]],
      password: ['', [Validators.required, Validators.minLength(6)]],
      phone: ['', [Validators.required, Validators.pattern(/^[0-9]{10}$/)]],
      address: ['', [Validators.required, Validators.minLength(5)]]
    });
  }

  onSubmit() {
    if (this.signupForm.valid) {
      console.log('SignUp Data:', this.signupForm.value);
      alert('SignUp successful! Redirecting to login...');
      this.router.navigate(['/login']);
    }
  }
}
