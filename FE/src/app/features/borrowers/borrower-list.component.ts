import { Component, inject, OnInit, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormControl } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { BorrowerService } from '../../core/services/feature.services';
import { Borrower } from '../../core/models/api.models';
import { arrayFrom } from '../../core/utils/response.utils';

@Component({
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, RouterLink],
  templateUrl: './borrower-list.component.html',
  styleUrl: './borrower-list.component.scss',
})
export class BorrowerListComponent implements OnInit {
  private service = inject(BorrowerService);

  loading = signal(true);
  error = signal('');
  borrowers: Borrower[] = [];
  search = new FormControl('');
  risk = new FormControl('');
  status = new FormControl('');
  sort = new FormControl('');

  ngOnInit() {
    this.load();
  }

  get filtered() {
    const term = (this.search.value || '').toLowerCase();
    let rows = this.borrowers.filter(
      (b) =>
        (!term ||
          b.name?.toLowerCase().includes(term) ||
          String(b.borrowerId || b.id)
            .toLowerCase()
            .includes(term)) &&
        (!this.risk.value ||
          String(b.riskCategory || '').toUpperCase() === this.risk.value) &&
        (!this.status.value ||
          String(b.loanStatus || '').toUpperCase() === this.status.value),
    );

    if (this.sort.value === 'riskScore') {
      rows = [...rows].sort(
        (a, b) => (b.riskScore || 0) - (a.riskScore || 0),
      );
    }

    if (this.sort.value === 'outstandingBalance') {
      rows = [...rows].sort(
        (a, b) =>
          (b.outstandingBalance || 0) - (a.outstandingBalance || 0),
      );
    }

    return rows;
  }

  private load() {
    this.loading.set(true);
    this.service.list({ page: 1, limit: 100 }).subscribe({
      next: (r) => {
        this.borrowers = arrayFrom(r).map((x) => x as Borrower);
        this.loading.set(false);
      },
      error: (e) => {
        this.error.set(
          e?.error?.message || 'Unable to load borrower data.',
        );
        this.loading.set(false);
      },
    });
  }
}
