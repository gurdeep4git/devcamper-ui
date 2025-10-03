import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class UserService {
  private currentUser = new BehaviorSubject(null);
  currentUser$ = this.currentUser.asObservable();

  constructor() {}

  setCurrentUser(user: any): void {
    this.currentUser.next(user);
  }

  getCurrentUser(): any {
    return this.currentUser.value;
  }
}
