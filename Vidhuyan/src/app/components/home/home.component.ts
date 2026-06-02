import { Component, OnInit, OnDestroy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { DemoService } from '../../services/demo.service';
import { RouterLink, RouterModule } from '@angular/router';

interface Testimonial {
  quote: string;
  name: string;
  role: string;
  school: string;
  city: string;
}

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [CommonModule, RouterLink, RouterModule],
  templateUrl: './home.component.html',
  styleUrl: './home.component.css'
})
export class HomeComponent implements OnInit, OnDestroy {
  activeTestimonialIndex = 0;
  private autoPlayInterval: any;

  testimonials: Testimonial[] = [
    {
      quote: "Vidhuyan has completely transformed how we manage academic records. The NEP 2020 compliance reporting saved our team hundreds of hours during term-end assessments.",
      name: "Dr. Ananya Mukherjee",
      role: "Academic Director",
      school: "Sharda International School",
      city: "Gurugram"
    },
    {
      quote: "The transport tracking module is a blessing. Parents receive live updates via WhatsApp about bus delays, which has significantly reduced call volumes to our reception.",
      name: "S. K. Viswanathan",
      role: "Managing Trustee",
      school: "DPS South",
      city: "Bengaluru"
    },
    {
      quote: "Fee collection used to be a stressful affair. Thanks to Vidhuyan's UPI and multi-installment integrations, our collections have become 95% digital and on-time.",
      name: "Sister Mary D'Souza",
      role: "Principal",
      school: "St. Xavier's Convent",
      city: "Mumbai"
    }
  ];

  constructor(private demoService: DemoService) {}

  ngOnInit(): void {
    this.startAutoPlay();
  }

  ngOnDestroy(): void {
    this.stopAutoPlay();
  }

  openDemo(): void {
    this.demoService.openDemoModal();
  }

  setTestimonial(index: number): void {
    this.activeTestimonialIndex = index;
    this.resetAutoPlay();
  }

  nextTestimonial(): void {
    this.activeTestimonialIndex = (this.activeTestimonialIndex + 1) % this.testimonials.length;
  }

  prevTestimonial(): void {
    this.activeTestimonialIndex = (this.activeTestimonialIndex - 1 + this.testimonials.length) % this.testimonials.length;
  }

  private startAutoPlay(): void {
    this.autoPlayInterval = setInterval(() => {
      this.nextTestimonial();
    }, 6000); // Switch every 6s
  }

  private stopAutoPlay(): void {
    if (this.autoPlayInterval) {
      clearInterval(this.autoPlayInterval);
    }
  }

  private resetAutoPlay(): void {
    this.stopAutoPlay();
    this.startAutoPlay();
  }
}
