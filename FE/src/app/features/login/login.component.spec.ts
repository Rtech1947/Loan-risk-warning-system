import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { of } from 'rxjs';
import { AuthService } from '../../core/services/auth.service';
import { LoginComponent } from './login.component';

describe('LoginComponent', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [LoginComponent],
      providers: [
        provideRouter([]),
        { provide: AuthService, useValue: { login: () => of({}), role: () => 'ANALYST' } }
      ]
    }).compileComponents();
  });

  it('should create', () => {
    expect(TestBed.createComponent(LoginComponent).componentInstance).toBeTruthy();
  });
});
