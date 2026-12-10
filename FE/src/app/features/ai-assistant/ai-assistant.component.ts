import { Component, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import {
  ReactiveFormsModule,
  FormControl,
  Validators,
} from '@angular/forms';
import { BorrowerService, AiService } from '../../core/services/feature.services';
import { Borrower, AiChatResponse } from '../../core/models/api.models';
import { arrayFrom, unwrap } from '../../core/utils/response.utils';

interface Message {
  role: 'user' | 'assistant';
  text: string;
  source?: string;
}

@Component({
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './ai-assistant.component.html',
  styleUrl: './ai-assistant.component.scss',
})
export class AiAssistantComponent {
  private borrowersService = inject(BorrowerService);
  private ai = inject(AiService);

  borrowers: Borrower[] = [];
  borrowerControl = new FormControl<number | null>(null);
  question = new FormControl('', Validators.required);
  messages = signal<Message[]>([]);
  loading = signal(false);
  error = signal('');

  suggestions = [
    'Why was this borrower flagged?',
    'What are the major risk factors?',
    'Has the borrower income declined?',
    'What actions should the analyst take?',
    'What is the recent payment history?',
  ];

  constructor() {
    this.borrowersService
      .list({ limit: 100 })
      .subscribe(
        (r) =>
          (this.borrowers = arrayFrom(r).map((x) => x as Borrower)),
      );
  }

  clearChat() {
    this.messages.set([]);
  }

  send() {
    const id = this.borrowerControl.value;
    const text = (this.question.value || '').trim();

    if (!id || !text) {
      return;
    }

    this.messages.update((items) => [
      ...items,
      { role: 'user', text },
    ]);
    this.question.setValue('');
    this.loading.set(true);

    this.ai.chat(id, text).subscribe({
      next: (r) => {
        const response = unwrap<AiChatResponse>(r, {});
        const data = response.data || response;
        const text = String(
          data.answer ||
            data.response ||
            data.message ||
            'Information is unavailable for this question.',
        );
        const source =
          data.provider || data.source || 'Backend AI service';

        this.messages.update((items) => [
          ...items,
          { role: 'assistant', text, source },
        ]);
        this.loading.set(false);
      },
      error: (e) => {
        this.messages.update((items) => [
          ...items,
          {
            role: 'assistant',
            text:
              e?.error?.message ||
              'Unable to get an AI response.',
          },
        ]);
        this.loading.set(false);
      },
    });
  }
}
