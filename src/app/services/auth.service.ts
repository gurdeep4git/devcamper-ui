import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { catchError, Observable, tap, throwError } from 'rxjs';
import { ResponseModel } from '../models/response.model';
import { TokenService } from './token.service';
import { jwtDecode } from 'jwt-decode';
import { UserService } from './user.service';

@Injectable({
  providedIn: 'root',
})
export class AuthService {
  private BASE_URL = 'http://localhost:5000/api/v1/auth';
  
  private http =  inject(HttpClient);
  private tokenService = inject(TokenService);
  private userService = inject(UserService);

  constructor() {}

  register(user: any): Observable<ResponseModel> {
    const url = `${this.BASE_URL}/register`;
    return this.http.post<ResponseModel>(url, user).pipe(
      tap((response: ResponseModel) => {
        if (response.success) {
          this.tokenService.setToken(response.token);
        }
      }),
      catchError((err) => {
        console.error('Login error:', err);
        return throwError(() => err);
      })
    );
  }

  getUser(): Observable<any> {
    const url = `${this.BASE_URL}/me`;
    return this.http.get(url);
  }

  logout(): void {
    this.tokenService.clearToken();
  }

  login(creds: { email: string; password: string }): Observable<ResponseModel> {
    const url = `${this.BASE_URL}/login`;

    return this.http.post<ResponseModel>(url, creds).pipe(
      tap((response: ResponseModel) => {
        if (response.success) {
          this.tokenService.setToken(response.token);
        }
      }),
      catchError((err) => {
        console.error('Login error:', err);
        return throwError(() => err);
      })
    );
  }

  isLoggedIn(): boolean {
    const token = this.tokenService.getToken();
    if (!token) return false;

    const decoded: any = this.getDecodedToken();
    const now = Date.now().valueOf() / 1000;  

    return decoded?.exp > now;
  }

  getDecodedToken(): any {
    const token = this.tokenService.getToken();
    if (!token) return null;

    try {
      return jwtDecode(token);
    } catch (e) {
      console.error('Token decode failed', e);
      return null;
    }
  }
}
