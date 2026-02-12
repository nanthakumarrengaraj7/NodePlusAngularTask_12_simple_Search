import { Component, OnInit, signal } from '@angular/core';
import { UserService } from './user-service';
import { ToastrService } from 'ngx-toastr';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-root',
  imports: [FormsModule, CommonModule],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App implements OnInit {
  name = '';
  email = '';
  searchText = '';
  users: any[] = [];

  constructor(private userService: UserService, private toastr: ToastrService) { }

  ngOnInit(): void {
    this.loadUser();
  }

  loadUser() {
    this.userService.getUser().subscribe({
      next: (res: any) => {
        this.users = res;
      },
      error: (err) => this.toastr.error(err.error.message || 'Failed To Load Users')
    });
  }

  createUser() {
    if (!this.name || !this.email) {
      this.toastr.warning('All Fields are required!');
      return;
    }

    this.userService.create({ name: this.name, email: this.email }).subscribe({
      next: () => {
        this.toastr.success('User Created Successfully');
        this.name = '';
        this.email = '';
        this.loadUser();
      },
      error: (err) => {
        this.toastr.error(err.error.message || 'Error During User Creation')
      }
    })
  }


  searchUser() {
    if (!this.searchText) {
      this.loadUser();
      return;
    }

    this.userService.searchUser(this.searchText).subscribe({
      next: (res: any) => {
        this.users = res;
      },
      error: (err) => this.toastr.error(err.error.message || 'Search Failed')
    });
  }
}
