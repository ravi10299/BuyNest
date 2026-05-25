import { Injectable } from '@angular/core';
import { Login, userData } from '../interface';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class Users {
  apiUrl = 'http://localhost:3000/users';

  constructor(private http: HttpClient) {}

  postUser(users: userData): Observable<userData> {
    return this.http.post<userData>(`${this.apiUrl}`, users);
  }

  userLogin(users: Login) {
    console.log(users);

    const email = users.email.trim();
    const password = users.password.trim();
    this.http.get<Login>(`${this.apiUrl}?email=${email}&password=${password}`);
  }
}
