import { Component, inject, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule } from '@angular/forms';
import { AuthService } from '../../services/auth.service';
import { ResponseModel } from '../../models/response.model';
import { Router } from '@angular/router';

@Component({
  selector: 'app-register',
  standalone: true,
  imports: [ReactiveFormsModule],
  templateUrl: './register.component.html',
  styleUrl: './register.component.scss',
})
export class RegisterComponent implements OnInit {
  private formBuilder = inject(FormBuilder);
  private authService = inject(AuthService);
  private router = inject(Router);

  readonly NAME_CONTROL = 'name';
  readonly EMAIL_CONTROL = 'email';
  readonly PASSWORD_CONTROL = 'password';
  readonly ROLE_CONTROL = 'role';

  registerForm!: FormGroup;
  error!: string;

  constructor() {}

  ngOnInit(): void {
    this.registerForm = this.formBuilder.group({
      [this.NAME_CONTROL]: [''],
      [this.EMAIL_CONTROL]: [''],
      [this.PASSWORD_CONTROL]: [''],
      [this.ROLE_CONTROL]: ['user'],
    });
  }

  onSubmit(): void {
    if (this.registerForm.invalid) return;

    this.authService.register(this.registerForm.value).subscribe({
      next: (response: ResponseModel) => {
        if (response.success) {
          this.router.navigate(['/bootcamps']);
        }
      },
      error: (error) => {
        this.error = error.error.error;
      },
    });
  }
}
