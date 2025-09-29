import { Component, inject, OnInit } from '@angular/core';
import { Router, RouterOutlet } from '@angular/router';
import { AuthService } from '../../services/auth.service';
import { UserService } from '../../services/user.service';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';

@Component({
  selector: 'app-main-layout',
  standalone: true,
  imports: [RouterOutlet],
  templateUrl: './main-layout.component.html',
  styleUrl: './main-layout.component.scss',
})
export class MainLayoutComponent implements OnInit {
  private authService = inject(AuthService);
  private router = inject(Router);
  private userService = inject(UserService);
  user: any;

  constructor() {}

  ngOnInit(): void {
    if (this.authService.isLoggedIn()) {
      this.authService
        .getUser()
        .pipe(takeUntilDestroyed())
        .subscribe({
          next: (response: any) => {
            this.user = response.data;
            this.userService.setCurrentUser(response.data);
          },
          error: (err) => {
            console.error('Session expired or invalid token', err);
            this.logout();
          },
        });
    }
  }

  logout(): void {
    this.authService.logout();
    this.router.navigate(['/']);
  }
}
