// import { Component, CUSTOM_ELEMENTS_SCHEMA } from '@angular/core';
// import { FormBuilder, FormGroup, Validators } from '@angular/forms';
// import { Router } from '@angular/router';


// @Component({
//   selector: 'app-customer-login',
//   standalone: false,
//   templateUrl: './customer-login.component.html',
//   styleUrl: './customer-login.component.css',
// })
// export class CustomerLoginComponent {

//   loginForm!: FormGroup;

//   constructor(private route : Router, private fb: FormBuilder) {
//     this.loginForm = this.fb.group({
//       email: ['', [Validators.required, Validators.email]],
//       password: ['', [Validators.required, Validators.minLength(6)]]
//     });
//   }

//   onSubmit() {
//     if (this.loginForm.valid) {
//       console.log('Login Data:', this.loginForm.value);
//     }
//   }
// }
///////////////////////////////////////////////////////////////////////////////////////////////


import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { UsersService } from '../users.service';
import { User } from '../users';
import { RouterModule } from '@angular/router';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-customer-login',
  templateUrl: './customer-login.component.html',
  styleUrls: ['./customer-login.component.css'],
  imports: [RouterModule, CommonModule, ReactiveFormsModule]
})
export class CustomerLoginComponent implements OnInit {
  loginForm!: FormGroup;
  message = '';

  constructor(
    private fb: FormBuilder,
    private userService: UsersService,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.loginForm = this.fb.group({
      email: ['', [Validators.required, Validators.email]],
      password: ['', [Validators.required, Validators.minLength(6)]],
    });
  }

  onSubmit(): void {
    if (this.loginForm.invalid) return;

    const { email, password } = this.loginForm.value;

    this.userService.getCustomers().subscribe((users: User[]) => {
      const matchedUser = users.find(
        (user) => user.email === email && user.password === password
      );

      if (matchedUser) {
        this.message = 'Login successful!';
        console.log('Logged in user:', matchedUser);
        // Optional: redirect to dashboard or home
        this.router.navigate(['/dashboard']); // change route as needed
      } else {
        this.message = 'Invalid email or password.';
      }
    });
  }
}
