import { Component, inject, OnInit, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormControl } from '@angular/forms';
import { AlertService } from '../../core/services/feature.services';
import { ApiAlert } from '../../core/models/api.models';
import { arrayFrom } from '../../core/utils/response.utils';

@Component({
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './risk-alerts.component.html',
  styleUrl: './risk-alerts.component.scss',
})
export class RiskAlertsComponent implements OnInit {
  private service = inject(AlertService);

  alerts: ApiAlert[] = [];
  error = signal('');
  selected = signal<ApiAlert | null>(null);
  search = new FormControl('');
  severity = new FormControl('');
  status = new FormControl('');

  ngOnInit() {
    this.load();
  }

  load() {
    this.service.list().subscribe({
      next: (r) => {
        this.alerts = arrayFrom(r).map((x) => x as ApiAlert);
      },
      error: (e) => {
        this.error.set(
          e?.error?.message || 'Unable to load alerts.',
        );
      },
    });
  }

  get filtered() {
    const term = (this.search.value || '').toLowerCase();

    return this.alerts.filter(
      (a) =>
        (!term ||
          String(a.borrowerName || a.borrowerId)
            .toLowerCase()
            .includes(term)) &&
        (!this.severity.value ||
          String(a.severity || '').toUpperCase() ===
            this.severity.value) &&
        (!this.status.value ||
          String(a.status || '').toUpperCase() === this.status.value),
    );
  }

  update(id: number, status: string) {
    this.service.updateStatus(id, status).subscribe({
      next: () => this.load(),
      error: (e) => {
        this.error.set(
          e?.error?.message || 'Unable to update alert status.',
        );
      },
    });
  }
}
