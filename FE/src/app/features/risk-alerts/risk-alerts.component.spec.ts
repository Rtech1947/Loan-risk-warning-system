import { TestBed } from '@angular/core/testing';
import { of } from 'rxjs';
import { AlertService } from '../../core/services/feature.services';
import { RiskAlertsComponent } from './risk-alerts.component';

describe('RiskAlertsComponent', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [RiskAlertsComponent],
      providers: [{ provide: AlertService, useValue: { list: () => of({ data: [] }), updateStatus: () => of({}) } }]
    }).compileComponents();
  });

  it('should create', () => {
    expect(TestBed.createComponent(RiskAlertsComponent).componentInstance).toBeTruthy();
  });
});
