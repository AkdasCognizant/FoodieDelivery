import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { RestaurantsService } from '../restaurants.service';
import { Restaurant } from '../restaurants';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-restaurantsignup',
  standalone: true,
  templateUrl: './restaurantsignup.component.html',
  styleUrl: './restaurantsignup.component.css',
   imports: [CommonModule, ReactiveFormsModule, RouterModule]
})
export class RestaurantsignupComponent {
   signupForm!: FormGroup;
  message = '';

  constructor(private fb: FormBuilder, private restaurantService: RestaurantsService) {}

  
  ngOnInit(): void {
    this.signupForm = this.fb.group({
      name: ['', Validators.required],
      email: ['', [Validators.required, Validators.email]],
      phone: ['', [Validators.required, Validators.pattern(/^\d{10}$/)]],
      address: ['', Validators.required],
      cuisineType: ['', Validators.required]
    });
  }

  get f() {
    return this.signupForm.controls;
  }


  onSubmit(): void {
    if (this.signupForm.invalid) return;

    const restaurantData: Restaurant = this.signupForm.value;

    this.restaurantService.addRestaurant(restaurantData).subscribe(() => {
      this.message = 'Restaurant registered successfully!';
      this.signupForm.reset();
    });
  }
}
