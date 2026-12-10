import { TestBed } from '@angular/core/testing';
import { ActivatedRoute, provideRouter } from '@angular/router';
import { of } from 'rxjs';
import { BorrowerService, PaymentService, RiskService, TransactionService } from '../../core/services/feature.services';
import { BorrowerDetailsComponent } from './borrower-details.component';

describe('BorrowerDetailsComponent', () => {
  beforeEach(async () => {
    const emptyResult = () => of({ data: [] });
    await TestBed.configureTestingModule({
      imports: [BorrowerDetailsComponent],
      providers: [
        provideRouter([]),
        { provide: ActivatedRoute, useValue: { snapshot: { paramMap: { get: () => '1' } } } },
        { provide: BorrowerService, useValue: { details: emptyResult, overview: emptyResult } },
        { provide: PaymentService, useValue: { forBorrower: emptyResult } },
        { provide: TransactionService, useValue: { forBorrower: emptyResult } },
        { provide: RiskService, useValue: { borrower: emptyResult, history: emptyResult } }
      ]
    }).compileComponents();
  });

  it('should create', () => {
    expect(TestBed.createComponent(BorrowerDetailsComponent).componentInstance).toBeTruthy();
  });
});
