import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { User } from '../../services/user';
import { Service } from '../../services/service';

@Component({
  selector: 'app-template-form',
  imports: [FormsModule, CommonModule],
  templateUrl: './template-form.html',
  styleUrl: './template-form.css',
})
export class TemplateForm {
  user = new User("Aranka", "Tecar", "0763038585", "miklos_aranka@yahoo.com", "Nurse");
  submitMessage: string = '';
  submitStatus: string = '';
  alertMessage: string = '';
  alertType: string = '';
  showAlert: boolean = false;

  constructor(private service: Service) { }

  submitUser() {
    this.service.addUser(this.user).subscribe(
      (response) => {
        this.showCustomAlert('User added successfully!', 'success');
        this.submitMessage = 'User added successfully!';
        this.submitStatus = 'success';
        // Reset form fields to empty
        this.user = new User("", "", "", "", "");
        setTimeout(() => {
          this.submitMessage = '';
          this.submitStatus = '';
        }, 3000);
      },
      (error) => {
        this.showCustomAlert('Error adding user. Please try again.', 'error');
        this.submitMessage = 'Error adding user. Please try again.';
        this.submitStatus = 'error';
        setTimeout(() => {
          this.submitMessage = '';
          this.submitStatus = '';
        }, 3000);
      }
    );
  }

  showCustomAlert(message: string, type: string) {
    this.alertMessage = message;
    this.alertType = type;
    this.showAlert = true;
    setTimeout(() => {
      this.showAlert = false;
    }, 3000);
  }

  closeAlert() {
    this.showAlert = false;
  }
}
