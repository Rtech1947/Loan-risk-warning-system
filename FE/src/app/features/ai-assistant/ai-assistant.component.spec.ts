import { TestBed } from '@angular/core/testing';
import { of } from 'rxjs';
import { AiService, BorrowerService } from '../../core/services/feature.services';
import { AiAssistantComponent } from './ai-assistant.component';

describe('AiAssistantComponent', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AiAssistantComponent],
      providers: [
        { provide: BorrowerService, useValue: { list: () => of({ data: [] }) } },
        { provide: AiService, useValue: { chat: () => of({}) } }
      ]
    }).compileComponents();
  });

  it('should create', () => {
    expect(TestBed.createComponent(AiAssistantComponent).componentInstance).toBeTruthy();
  });
});
