import { NgIf } from '@angular/common';
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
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

  singUpUser(users: userData) {
    console.log(users);
    this.userService.postUser(users).subscribe((result) => {
      console.log(result);
    });
  }

  userLoggedIn(users: userData) {
    console.log(users);
  }

  showUserSignUp() {
    this.showUserform = true;
  }
  showUserSingUp() {
    this.showUserform = false;
  }
}
