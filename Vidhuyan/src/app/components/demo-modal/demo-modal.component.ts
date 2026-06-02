import { Component, OnInit, OnDestroy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule, NgForm } from '@angular/forms';
import { DemoService } from '../../services/demo.service';
import { Subscription } from 'rxjs';

@Component({
  selector: 'app-demo-modal',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './demo-modal.component.html',
  styleUrl: './demo-modal.component.css'
})
export class DemoModalComponent implements OnInit, OnDestroy {
  isOpen = false;
  isSubmitted = false;
  private sub!: Subscription;

  // Form Model
  formData = {
    name: '',
    email: '',
    phone: '',
    schoolName: '',
    schoolSize: '',
    curriculum: '',
    preferredDate: '',
    preferredTime: ''
  };

  constructor(private demoService: DemoService) {}

  ngOnInit(): void {
    this.sub = this.demoService.isModalOpen$.subscribe(state => {
      this.isOpen = state;
      if (state) {
        // Reset state on reopen
        this.isSubmitted = false;
        this.resetForm();
      }
    });
  }

  ngOnDestroy(): void {
    if (this.sub) {
      this.sub.unsubscribe();
    }
  }

  closeModal(): void {
    this.demoService.closeDemoModal();
  }

  onSubmit(form: NgForm): void {
    if (form.valid) {
      this.isSubmitted = true;
      // In production, send formData to API.
      console.log('Demo booked successfully:', this.formData);
    }
  }

  resetForm(): void {
    this.formData = {
      name: '',
      email: '',
      phone: '',
      schoolName: '',
      schoolSize: '',
      curriculum: '',
      preferredDate: '',
      preferredTime: ''
    };
  }
}
