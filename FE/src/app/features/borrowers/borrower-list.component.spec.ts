import { TestBed } from '@angular/core/testing';
import { of } from 'rxjs';
import { BorrowerService } from '../../core/services/feature.services';
import { BorrowerListComponent } from './borrower-list.component';

describe('BorrowerListComponent', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [BorrowerListComponent],
      providers: [{ provide: BorrowerService, useValue: { list: () => of({ data: [] }) } }]
    }).compileComponents();
  });

  it('should create', () => {
    expect(TestBed.createComponent(BorrowerListComponent).componentInstance).toBeTruthy();
  });
});
