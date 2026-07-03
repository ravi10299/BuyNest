import { Injectable } from '@angular/core';
import { Login, userData } from '../interface';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { UserAuth } from '../auth/user-auth';
import { Router } from '@angular/router';

@Injectable({
  providedIn: 'root',
})
export class Users {
  apiUrl = 'http://localhost:3000/users';

  constructor(
    private http: HttpClient,
    private userAuth: UserAuth,
    private route: Router,
  ) {}

  postUser(client: userData) {
    this.http
      .post<userData>(this.apiUrl, client, {
        observe: 'response',
      })
      .subscribe((result) => {
        console.log('result users', result);
        if (result) {
          this.userAuth.signUp(result.body!);
          this.route.navigate(['/home']);
        }
      });
  }

  userLogin(client: Login) {
    console.log(client);

    const email = client.email.trim();
    const password = client.password.trim();
    this.http.get<Login>(`${this.apiUrl}?email=${email}&password=${password}`);
  }
}
