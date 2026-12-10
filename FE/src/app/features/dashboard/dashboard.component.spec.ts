import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { of } from 'rxjs';
import { AuthService } from '../../core/services/auth.service';
import { BorrowerService, DashboardService } from '../../core/services/feature.services';
import { DashboardComponent } from './dashboard.component';

describe('DashboardComponent', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [DashboardComponent],
      providers: [
        provideRouter([]),
        { provide: AuthService, useValue: { role: () => 'ANALYST', user: () => null } },
        { provide: DashboardService, useValue: { summary: () => of({ data: {} }), riskDistribution: () => of({ data: [] }), recentAlerts: () => of({ data: [] }) } },
        { provide: BorrowerService, useValue: { list: () => of({ data: [] }) } }
      ]
    }).compileComponents();
  });

  it('should create', () => {
    expect(TestBed.createComponent(DashboardComponent).componentInstance).toBeTruthy();
  });
});
