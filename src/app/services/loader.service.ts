import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class LoaderService {
  count = 0;

  private isLoading = new BehaviorSubject(false);
  isLoading$ = this.isLoading.asObservable();

  constructor() {}

  show(): void {
    this.count++;
    if (this.count === 1) {
      this.isLoading.next(true);
    }
  }

  hide(): void {
    if (this.count > 0) {
      this.count--;
    }

    if (this.count === 0) {
      this.isLoading.next(false);
    }
  }

}
