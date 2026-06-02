import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { DemoService } from '../../services/demo.service';

@Component({
  selector: 'app-solution',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './solution.component.html',
  styleUrl: './solution.component.css'
})
export class SolutionComponent {
  activeTab = 'lms';

  constructor(private demoService: DemoService) {}

  selectTab(tabId: string): void {
    this.activeTab = tabId;
  }

  openDemo(): void {
    this.demoService.openDemoModal();
  }
}
