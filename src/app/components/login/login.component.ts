import { Component, inject } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { AuthService } from '../../services/auth.service';
import { Router } from '@angular/router';
import { ResponseModel } from '../../models/response.model';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [ReactiveFormsModule],
  templateUrl: './login.component.html',
  styleUrl: './login.component.scss',
})
export class LoginComponent {
  private formBuilder = inject(FormBuilder);
  private authService = inject(AuthService);
  private router = inject(Router);

  readonly EMAIL_CONTROL = 'email';
  readonly PASSWORD_CONTROL = 'password';

  loginForm!: FormGroup;
  error!: string;

  constructor() {}

  ngOnInit(): void {
    this.loginForm = this.formBuilder.group({
      [this.EMAIL_CONTROL]: ['',[Validators.required]],
      [this.PASSWORD_CONTROL]: ['',[Validators.required]],
    });
  }

  onSubmit(): void {
    if (this.loginForm.invalid) return;

    this.authService.login(this.loginForm.value).subscribe({
      next: (response: ResponseModel) => {
        if (response.success) {
          this.router.navigate(['/bootcamps']);
        }
      },
      error: (error: any) => {
        this.error = error.error.error;
      },
    });
  }
}
