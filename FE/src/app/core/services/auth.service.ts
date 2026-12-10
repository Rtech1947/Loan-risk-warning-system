import { Injectable, inject, signal } from '@angular/core';
import { Router } from '@angular/router';
import { tap } from 'rxjs';
import { ApiService } from './api.service';
import { AuthResponse, User } from '../models/api.models';

const TOKEN_KEY = 'loa_risk_token';
const USER_KEY = 'loa_risk_user';

@Injectable({ providedIn: 'root' })
export class AuthService {
  private api = inject(ApiService);
  private router = inject(Router);
  user = signal<User | null>(this.readUser());

  login(email: string, password: string) {
    return this.api.post<AuthResponse>('/auth/login', { email, password }).pipe(
      tap(response => {
        const payload = response.data || response;
        const token = payload.token || payload.accessToken;
        const user = payload.user;
        if (token) localStorage.setItem(TOKEN_KEY, token);
        if (user) {
          localStorage.setItem(USER_KEY, JSON.stringify(user));
          this.user.set(user);
        }
      })
    );
  }

  me() {
    return this.api.get<{ data?: User } & User>('/auth/me').pipe(
      tap(response => {
        const user = response.data || response;
        if (user?.id) {
          localStorage.setItem(USER_KEY, JSON.stringify(user));
          this.user.set(user);
        }
      })
    );
  }

  getToken(): string | null { return localStorage.getItem(TOKEN_KEY); }
  isAuthenticated(): boolean { return !!this.getToken(); }
  role(): string | null { return this.user()?.role?.toUpperCase() || null; }

  logout(): void {
    localStorage.removeItem(TOKEN_KEY);
    localStorage.removeItem(USER_KEY);
    this.user.set(null);
    this.router.navigate(['/login']);
  }

  private readUser(): User | null {
    try {
      const value = localStorage.getItem(USER_KEY);
      return value ? JSON.parse(value) as User : null;
    } catch { return null; }
  }
}
