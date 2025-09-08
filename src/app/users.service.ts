// import { HttpClient } from '@angular/common/http';
// import { Injectable } from '@angular/core';

// @Injectable({
//   providedIn: 'root'
// })
// export class UsersService {

//   constructor(private users : HttpClient) { }

//   userUrl : string = "http://localhost:3000/users";

  
// }

//////////////////////////////////////////////////////////////////////////////////////////////

// import { Injectable } from '@angular/core';
// import { HttpClient } from '@angular/common/http';
// import { Observable } from 'rxjs';
// import users from './users';
 
// @Injectable({
//   providedIn: 'root',
// })
// export class UsersService {
//   userUrl : string = 'http://localhost:3000/users';
 
//   constructor(private http: HttpClient) {}
 
//   signUp(users: any): Observable<any> {
//     return this.http.post(this.userUrl, users);
//   }
 
//   getCustomers(): Observable<any> {
//     return this.http.get(this.userUrl);
//   }

//   insertData (usersObj : users): Observable<any>
//   {
//     return this.user
//   }
// }
 ////////////////////////////////////////////////////////////////////////////////

import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { User } from './users';
 
@Injectable({
  providedIn: 'root',
})
export class UsersService {
  private apiUrl = 'http://localhost:3000/customers';
 
  constructor(private http: HttpClient) {}
 
  // Insert a new customer
  signUp(user: User): Observable<User> {
    return this.http.post<User>(this.apiUrl, user);
  }
 
  // Get all customers
  getCustomers(): Observable<User[]> {
    return this.http.get<User[]>(this.apiUrl);
  }

  updateCustomer(id: number, user: User): Observable<User> {
  return this.http.put<User>(`${this.apiUrl}/${id}`, user);
}

}
