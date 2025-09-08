import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Restaurant } from './restaurants';

@Injectable({
  providedIn: 'root'
})
export class RestaurantsService {

  private apiUrl = 'http://localhost:3000/restaurants'; // json-server endpoint

  constructor(private http: HttpClient) {}

  addRestaurant(data: Restaurant): Observable<Restaurant> {
    return this.http.post<Restaurant>(this.apiUrl, data);
  }

  getRestaurants(): Observable<Restaurant[]> {
    return this.http.get<Restaurant[]>(this.apiUrl);
  }
}
