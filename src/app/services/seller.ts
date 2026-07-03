import { HttpClient } from '@angular/common/http';
import { EventEmitter, Injectable } from '@angular/core';
import { Login, SellerData } from '../interface';
import { BehaviorSubject, flatMap, Observable } from 'rxjs';
import { Router } from '@angular/router';
import { Auth } from '../auth/auth';

@Injectable({
  providedIn: 'root',
})
export class Seller {
  // apiurl = 'http://localhost:3000/users';
  apiurl = 'https://buynest-t63k.onrender.com/seller';
  isSellerLoggedIn = new BehaviorSubject<boolean>(false);
  errorEvent = new BehaviorSubject<boolean>(false);

  constructor(
    private http: HttpClient,
    private router: Router,
    private auth: Auth,
  ) {}

  postUser(users: SellerData) {
    this.http.post<SellerData>(this.apiurl, users, { observe: 'response' }).subscribe((result) => {
      console.log('result ravi : ', result);
      if (result) {
        this.auth.signUp(result.body!);
        this.router.navigate(['/seller-home']);
      }
    });
  }
  reloadSeller() {
    if (localStorage.getItem('isLoggedIn') === 'true') {
      this.isSellerLoggedIn.next(true);
      this.router.navigate(['/seller-home']);
    }
  }

  userLogin(user: Login) {
    console.log(user);
    const email = user.email.trim();
    const password = user.password.trim();

    this.http
      .get(`${this.apiurl}?email=${email}&password=${password}`, {
        observe: 'response',
      })
      .subscribe((result: any) => {
        console.log(result);

        if (result && result.body && result.body.length === 1) {
          // only user data pass .....
          this.auth.login(result.body[0]); //ye login function auth.ts file me hai ....

          this.errorEvent.next(false);
          this.router.navigate(['/seller-home']);
        } else {
          this.errorEvent.next(true);
          console.log(this.errorEvent.value);
          console.log('Invalid credentials');
        }
      });
  }
}
