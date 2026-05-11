import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Service } from '../../services/service';
import { User } from '../../services/user';

@Component({
  selector: 'app-schedule-form',
  imports: [CommonModule],
  templateUrl: './schedule-form.html',
  styleUrl: './schedule-form.css',
})
export class ScheduleForm {
  employees: any;
  
  constructor(private myService: Service) { }

  ngOnInit(): void {
    this.loadData();
  }

  loadData(): void {
    this.myService.getData().subscribe((data) => {
      this.employees = data;
    });
  }

  editUser(user: any): void {
    const lastName = prompt('Enter Last Name:', user.lastName);
    if (lastName === null) return;
    
    const firstName = prompt('Enter First Name:', user.firstName);
    if (firstName === null) return;
    
    const phone = prompt('Enter Phone:', user.phone);
    if (phone === null) return;
    
    const email = prompt('Enter Email:', user.email);
    if (email === null) return;
    
    const role = prompt('Enter Role:', user.role);
    if (role === null) return;

    const updatedUser = new User(lastName, firstName, phone, email, role);
    this.myService.updateUser(user.id, updatedUser).subscribe(
      (response) => {
        alert('User updated successfully!');
        this.loadData();
      },
      (error) => {
        alert('Error updating user. Please try again.');
      }
    );
  }

  deleteUser(index: number, userId: any): void {
    if (confirm('Are you sure you want to delete this user?')) {
      this.myService.deleteUser(userId).subscribe(
        (response) => {
          alert('User deleted successfully!');
        this.loadData();
        },
        (error) => {
          alert('Error deleting user. Please try again.');
        }
      );
    }
  }
}
