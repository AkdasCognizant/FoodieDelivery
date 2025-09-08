import { Component } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { Route, RouterModule } from '@angular/router';

import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-common-login',
  standalone: true,
  templateUrl: './common-login.component.html',
  styleUrl: './common-login.component.css',
   imports: [
    CommonModule,           // ✅ Enables *ngIf, *ngFor, ngClass, etc.
    ReactiveFormsModule,    // ✅ Enables [formGroup]
    RouterModule            // ✅ Enables [routerLink]
  ]
})


export class CommonLoginComponent  {
  loginForm!: FormGroup;

  constructor(private fb: FormBuilder) {}

  ngOnInit(): void {
    this.loginForm = this.fb.group({
      role: ['', Validators.required],
      email: [{ value: '', disabled: true }, [Validators.required, Validators.email]],
      password: [{ value: '', disabled: true }, [Validators.required, Validators.minLength(6)]]
    });

    this.loginForm.get('role')?.valueChanges.subscribe(role => {
      if (role) {
        this.loginForm.get('email')?.enable();
        this.loginForm.get('password')?.enable();
      } else {
        this.loginForm.get('email')?.disable();
        this.loginForm.get('password')?.disable();
      }
    });
  }

  onSubmit(): void {
    if (this.loginForm.valid) {
      console.log('Form submitted:', this.loginForm.value);
      // Add your login logic here
    }
  }
}
