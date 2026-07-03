import { EventEmitter, Injectable } from '@angular/core';
import { Login, userData } from '../interface';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { UserAuth } from '../auth/user-auth';
import { Router } from '@angular/router';

@Injectable({
  providedIn: 'root',
})
export class Users {
  // apiUrl = 'http://localhost:3000/users';
  apiUrl = 'https://buynest-t63k.onrender.com/users';

  invalidUserAuth = new EventEmitter<boolean>(false);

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

  clientAuthReload() {
    if (localStorage.getItem('client')) {
      this.route.navigate(['/home']);
    }
  }

  userLogin(client: Login) {
    const email = client.email.trim();
    const password = client.password.trim();

    this.http
      .get<Login[]>(`${this.apiUrl}?email=${email}&password=${password}`, { observe: 'response' })
      .subscribe((result) => {
        console.log(result);

        if (result.body && result.body.length) {
          this.userAuth.login(result.body[0]);

          console.log(result.body[0]);
          this.invalidUserAuth.next(false);
          this.route.navigate(['/home']);
        } else {
          console.log('Invalid email or password');
          this.invalidUserAuth.next(true);
        }
      });
  }
}
