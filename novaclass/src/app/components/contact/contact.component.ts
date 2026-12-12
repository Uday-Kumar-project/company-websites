import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule, NgForm } from '@angular/forms';
import { DemoService } from '../../services/demo.service';

@Component({
  selector: 'app-contact',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './contact.component.html',
  styleUrl: './contact.component.css'
})
export class ContactComponent {
  formData = {
    name: '',
    email: '',
    schoolName: '',
    phone: '',
    message: ''
  };
  isSuccessToastVisible = false;

  constructor(private demoService: DemoService) {}

  onSubmit(form: NgForm): void {
    if (form.valid) {
      console.log('Contact form submitted:', this.formData);
      this.isSuccessToastVisible = true;
      
      // Reset form
      form.resetForm();
      this.formData = {
        name: '',
        email: '',
        schoolName: '',
        phone: '',
        message: ''
      };

      // Hide toast after 6 seconds
      setTimeout(() => {
        this.hideToast();
      }, 6000);
    }
  }

  hideToast(): void {
    this.isSuccessToastVisible = false;
  }

  openDemo(): void {
    this.demoService.openDemoModal();
  }
}
