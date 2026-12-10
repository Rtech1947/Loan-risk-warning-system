import { TestBed } from '@angular/core/testing';
import { AuthService } from '../../core/services/auth.service';
import { MyAccountComponent } from './my-account.component';

describe('MyAccountComponent', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [MyAccountComponent],
      providers: [{ provide: AuthService, useValue: { user: () => ({ name: 'Test User', email: 'test@example.com' }), role: () => 'ANALYST', logout: () => undefined } }]
    }).compileComponents();
  });

  it('should create', () => {
    expect(TestBed.createComponent(MyAccountComponent).componentInstance).toBeTruthy();
  });
});
