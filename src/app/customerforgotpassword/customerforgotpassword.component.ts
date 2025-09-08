import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';

import { UsersService } from '../users.service';
import { User } from '../users';

import { CommonModule } from '@angular/common';
import { Router, RouterModule } from '@angular/router';



@Component({
  selector: 'app-customerforgotpassword',
  standalone: true,
  templateUrl: './customerforgotpassword.component.html',
  styleUrl: './customerforgotpassword.component.css',
    imports: [CommonModule, ReactiveFormsModule, RouterModule]
})
export class CustomerforgotpasswordComponent {

   forgotForm!: FormGroup;
  submitted = false;
  message = '';

  constructor(private fb: FormBuilder, private userService: UsersService) {}

  ngOnInit(): void {
    this.forgotForm = this.fb.group({
      email: ['', [Validators.required, Validators.email]],
      newPassword: ['', [Validators.required, Validators.minLength(6)]]
    });
  }

  onSubmit(): void {
    this.submitted = true;
    if (this.forgotForm.invalid) return;

    const { email, newPassword } = this.forgotForm.value;

    this.userService.getCustomers().subscribe((users: User[]) => {
      const user = users.find(u => u.email === email);

      if (!user) {
        this.message = 'Email not found.';
        return;
      }

      const updatedUser: User = { ...user, password: newPassword };

      this.userService.updateCustomer(user.id!, updatedUser).subscribe(() => {
        this.message = 'Password updated successfully!';
      });
    });
  }
}
