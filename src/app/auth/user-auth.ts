import { Injectable } from '@angular/core';
import { Login, userData } from '../interface';

@Injectable({
  providedIn: 'root',
})
export class UserAuth {
  isLoggedInclient: boolean = this.checklogin();

  private checklogin(): boolean {
    return localStorage.getItem('isLoggedInclient') === 'true';
  }

  signUp(user: userData) {
    console.log(user);
    localStorage.setItem('client', JSON.stringify(user));
    localStorage.setItem('isLoggedInclient', 'true');
    this.isLoggedInclient = true;
  }

  logout() {
    localStorage.removeItem('client');
    localStorage.removeItem('isLoggedInclient');
    this.isLoggedInclient = false;
  }

  login(user: Login) {
    localStorage.setItem('client', JSON.stringify(user));
    localStorage.setItem('isLoggedInclient', 'true');
    this.isLoggedInclient = true;
  }
}
