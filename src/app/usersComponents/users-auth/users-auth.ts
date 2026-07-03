import { NgIf } from '@angular/common';
import { Component } from '@angular/core';
import { FormsModule, NgForm } from '@angular/forms';
import { userData } from '../../interface';
import { Users } from '../../services/users';

@Component({
  selector: 'app-users-auth',
  imports: [FormsModule, NgIf],
  templateUrl: './users-auth.html',
  styleUrl: './users-auth.css',
})
export class UsersAuth {
  showUserform: boolean = false;

  constructor(private userService: Users) {}

  singUpUser(form: NgForm): void {
    console.log(form); // yaha value aa raha hai
    if (form.invalid) {
      return;
    }
    const client = form.value;
    console.log(client); //undefibe kyu aa raha hai
    this.userService.postUser(client);
  }

  userLoggedIn(client: userData) {
    console.log(client);
  }

  showUserSignUp() {
    this.showUserform = true;
  }
  showUserSingUp() {
    this.showUserform = false;
  }
}
