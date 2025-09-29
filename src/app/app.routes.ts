import { Routes } from '@angular/router';
import { RegisterComponent } from './components/register/register.component';
import { BootcampComponent } from './components/bootcamp/bootcamp.component';
import { MainLayoutComponent } from './layouts/main-layout/main-layout.component';
import { AuthLayoutComponent } from './layouts/auth-layout/auth-layout.component';
import { authGuard } from './guards/auth.guard';
import { LoginComponent } from './components/login/login.component';

export const routes: Routes = [
  { path: '', redirectTo: 'login', pathMatch: 'full' },
  {
    path: '',
    canActivate:[authGuard],
    component: MainLayoutComponent,
    children: [
      { path: 'bootcamps', title: 'Bootcamps', component: BootcampComponent },
    ],
  },
  {
    path: '',
    component: AuthLayoutComponent,
    children: [
      { path: 'register', title: 'Register', component: RegisterComponent },
      { path: 'login', title: 'Login', component: LoginComponent },
    ],
  },
];
