import { Injectable } from '@angular/core';
import { Login, SellerData } from '../interface';

@Injectable({
  providedIn: 'root',
})
export class Auth {
  isLoggedIn: boolean = this.checklogin();

  private checklogin(): boolean {
    return localStorage.getItem('isLoggedIn') === 'true';
  }

  signUp(seller: SellerData) {
    localStorage.setItem('users', JSON.stringify(seller));
    localStorage.setItem('isLoggedIn', 'true');
    this.isLoggedIn = true;
  }

  logout() {
    localStorage.removeItem('users');
    localStorage.removeItem('isLoggedIn');
    this.isLoggedIn = false;
  }

  login(seller: Login) {
    localStorage.setItem('users', JSON.stringify(seller));
    localStorage.setItem('isLoggedIn', 'true');
    this.isLoggedIn = true;
  }
}
