import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class DemoService {
  private isModalOpenSource = new BehaviorSubject<boolean>(false);
  isModalOpen$: Observable<boolean> = this.isModalOpenSource.asObservable();

  openDemoModal(): void {
    this.isModalOpenSource.next(true);
  }

  closeDemoModal(): void {
    this.isModalOpenSource.next(false);
  }
}
