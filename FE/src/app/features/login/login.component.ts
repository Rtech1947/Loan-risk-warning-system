import { Component, inject, signal } from '@angular/core';
import { ReactiveFormsModule, FormBuilder, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { AuthService } from '../../core/services/auth.service';

@Component({
  standalone: true,
  imports: [ReactiveFormsModule],
  templateUrl: './login.component.html',
  styleUrl: './login.component.scss'
})
export class LoginComponent {
  private fb = inject(FormBuilder);
  private auth = inject(AuthService);
  private router = inject(Router);
  loading = signal(false);
  showPassword = signal(false);
  error = signal('');
  form = this.fb.nonNullable.group({
    email: ['', [Validators.required, Validators.email]],
    password: ['', Validators.required]
  });

  submit() {
    if (this.form.invalid) return;
    this.loading.set(true);
    this.error.set('');
    const { email, password } = this.form.getRawValue();
    this.auth.login(email, password).subscribe({
      next: () => this.redirect(),
      error: err => {
        this.loading.set(false);
        this.error.set(err?.error?.message || 'Login failed. Please check your credentials.');
      }
    });
  }

  fillDemo(role: 'analyst' | 'borrower') {
    this.form.setValue(role === 'analyst'
      ? { email: 'analyst@demo.com', password: 'Analyst@123' }
      : { email: 'borrower@demo.com', password: 'Borrower@123' });
  }

  private redirect() {
    this.loading.set(false);
    this.router.navigate([this.auth.role() === 'BORROWER' ? '/dashboard' : '/dashboard']);
  }
}
