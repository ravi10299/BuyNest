import { Component } from '@angular/core';
import { FormsModule, NgForm } from '@angular/forms';

import { Seller } from '../../services/seller';

import { NgIf, NgStyle } from '@angular/common';

@Component({
  selector: 'app-seller-auth',
  imports: [FormsModule, NgIf],
  templateUrl: './seller-auth.html',
  styleUrl: './seller-auth.css',
})
export class SellerAuth {
  showFormLogin = false;
  user: Seller[] = [];

  errorMessageLoginForm: string = '';

  constructor(private userService: Seller) {}

  ngOnInit() {
    // this.userService.getUser().subscribe((data) => {
    //   this.user = data;
    //   console.log(this.user);
    // });

    this.userService.errorEvent.subscribe((isError) => {
      console.log(isError);
      if (isError) {
        this.errorMessageLoginForm = "Email or password doesn't match";
      } else {
        this.errorMessageLoginForm = '';
      }
    });
    this.userService.reloadSeller();
  }
  signUp(form: NgForm): void {
    if (form.invalid) {
      return;
    }

    const user = form.value;

    this.userService.postUser(user);

    // console.log(users);
    // const payload = {
    //   name: users.name,
    //   email: users.email,
    //   password: users.password,
    // };
    // this.userService.postUser(payload);
    // this.userService.postUser(payload).subscribe((data) => {
    //   // this.userService.getUser().subscribe((data) => {
    //   //   this.user = data;
    //   // if (data) {
    //   //   this.router.navigate(['seller-home']);
    //   // }
    //   // });
    // });
    // this.auth.login();
    // this.router.navigate(['/seller-home']);
  }

  logIn(form: NgForm) {
    if (form.invalid) {
      return;
    }

    const users = form.value;
    console.warn('login seller: ', users);
    this.userService.userLogin(users); //goto seller.ts file me function bana hai....
  }

  gotoLogin() {
    this.showFormLogin = true;
  }
  gotoSignUp() {
    this.showFormLogin = false;
  }
}
