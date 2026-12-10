import { Component, inject, OnInit } from '@angular/core';
import { CommonModule, CurrencyPipe } from '@angular/common';
import { RouterLink } from '@angular/router';
import { BaseChartDirective } from 'ng2-charts';
import { ChartConfiguration } from 'chart.js';
import {
  DashboardService,
  BorrowerService,
} from '../../core/services/feature.services';
import { AuthService } from '../../core/services/auth.service';
import { arrayFrom, unwrap } from '../../core/utils/response.utils';
import {
  ApiAlert,
  Borrower,
  DashboardSummary,
  RiskDistributionItem,
} from '../../core/models/api.models';

@Component({
  standalone: true,
  imports: [CommonModule, CurrencyPipe, RouterLink, BaseChartDirective],
  templateUrl: './dashboard.component.html',
  styleUrl: './dashboard.component.scss',
})
export class DashboardComponent implements OnInit {
  auth = inject(AuthService);
  private dashboard = inject(DashboardService);
  private borrowers = inject(BorrowerService);

  error = '';
  summaryCards: Array<{
    label: string;
    value: number;
    icon: string;
    color: string;
  }> = [];
  distribution: RiskDistributionItem[] = [];
  recentAlerts: ApiAlert[] = [];
  priorityBorrowers: Borrower[] = [];
  trendLabels: string[] = [];

  doughnutData: ChartConfiguration<'doughnut'>['data'] = {
    labels: [],
    datasets: [
      {
        data: [],
        backgroundColor: ['#21a67a', '#e8ad32', '#ed7b45', '#dc4c64'],
        borderWidth: 0,
      },
    ],
  };
  doughnutOptions: ChartConfiguration<'doughnut'>['options'] = {
    cutout: '68%',
    plugins: { legend: { position: 'bottom' } },
  };
  lineData: ChartConfiguration<'line'>['data'] = {
    labels: [],
    datasets: [
      {
        data: [],
        borderColor: '#3157d5',
        backgroundColor: 'rgba(49,87,213,.08)',
        fill: true,
        tension: 0.35,
      },
    ],
  };
  lineOptions: ChartConfiguration<'line'>['options'] = {
    responsive: true,
    plugins: { legend: { display: false } },
    scales: { y: { beginAtZero: true, max: 100 } },
  };

  ngOnInit() {
    if (this.auth.role() === 'BORROWER') {
      return;
    }

    this.dashboard.summary().subscribe({
      next: (response) => {
        const value = unwrap<Record<string, unknown>>(response, {});
        const get = (keys: string[]) =>
          keys.map((k) => Number(value[k] ?? 0)).find((n) => n !== 0) ?? 0;
        const values = [
          {
            label: 'Total Borrowers',
            value: get(['totalBorrowers', 'total_borrowers', 'total']),
            icon: '◉',
            color: 'blue',
          },
          {
            label: 'Low Risk',
            value: get(['lowRisk', 'low_risk', 'LOW']),
            icon: '✓',
            color: 'green',
          },
          {
            label: 'Watchlist',
            value: get(['watchlist', 'WATCHLIST']),
            icon: '◷',
            color: 'yellow',
          },
          {
            label: 'High Risk',
            value: get(['highRisk', 'high_risk', 'HIGH', 'HIGH_RISK']),
            icon: '!',
            color: 'orange',
          },
          {
            label: 'Critical',
            value: get(['critical', 'CRITICAL']),
            icon: '◆',
            color: 'red',
          },
          {
            label: 'Open Alerts',
            value: get(['openAlerts', 'open_alerts', 'open']),
            icon: '⚑',
            color: 'purple',
          },
        ];
        this.summaryCards = values;
      },
      error: () =>
        (this.error = 'Unable to load dashboard summary.'),
    });

    this.dashboard.riskDistribution().subscribe((response) => {
      const raw = arrayFrom(response);
      this.distribution = raw.map((item) => {
        const r = item as Record<string, unknown>;
        return {
          category: String(
            r['category'] || r['label'] || r['riskCategory'] || '',
          ),
          count: Number(r['count'] ?? r['value'] ?? 0),
        };
      });
      this.doughnutData = {
        labels: this.distribution.map((x) => x.category),
        datasets: [
          {
            data: this.distribution.map((x) => x.count),
            backgroundColor: [
              '#21a67a',
              '#e8ad32',
              '#ed7b45',
              '#dc4c64',
            ],
            borderWidth: 0,
          },
        ],
      };
    });

    this.dashboard.recentAlerts().subscribe(
      (response) =>
        (this.recentAlerts = arrayFrom(response).map(
          (x) => x as ApiAlert,
        )),
    );

    this.borrowers
      .list({ sort: 'riskScore', order: 'desc', limit: 5 })
      .subscribe((response) => {
        this.priorityBorrowers = arrayFrom(response)
          .map((x) => x as Borrower)
          .sort(
            (a, b) =>
              (b.riskScore || 0) - (a.riskScore || 0),
          )
          .slice(0, 5);
      });
  }

  initials(name: string) {
    return (
      name
        ?.split(' ')
        .map((x) => x[0])
        .join('')
        .slice(0, 2)
        .toUpperCase() || 'B'
    );
  }
}
