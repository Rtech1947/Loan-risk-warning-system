import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { AuthService } from '../core/services/auth.service';
import { MainLayoutComponent } from './main-layout.component';

describe('MainLayoutComponent', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [MainLayoutComponent],
      providers: [
        provideRouter([]),
        { provide: AuthService, useValue: { role: () => 'ANALYST', user: () => ({ name: 'Test User' }), logout: () => undefined } }
      ]
    }).compileComponents();
  });

  it('should create', () => {
    expect(TestBed.createComponent(MainLayoutComponent).componentInstance).toBeTruthy();
  });
});
