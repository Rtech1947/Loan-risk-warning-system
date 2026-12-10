import { Component, inject, OnInit } from '@angular/core';
import { CommonModule, CurrencyPipe } from '@angular/common';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { BaseChartDirective } from 'ng2-charts';
import { ChartConfiguration } from 'chart.js';
import {
  BorrowerService,
  PaymentService,
  TransactionService,
  RiskService,
} from '../../core/services/feature.services';
import { arrayFrom, unwrap } from '../../core/utils/response.utils';

@Component({
  standalone: true,
  imports: [CommonModule, CurrencyPipe, RouterLink, BaseChartDirective],
  templateUrl: './borrower-details.component.html',
  styleUrl: './borrower-details.component.scss',
})
export class BorrowerDetailsComponent implements OnInit {
  private route = inject(ActivatedRoute);
  private borrowers = inject(BorrowerService);
  private paymentService = inject(PaymentService);
  private transactionService = inject(TransactionService);
  private risks = inject(RiskService);

  id = this.route.snapshot.paramMap.get('id') || '';
  profile: Record<string, unknown> = {};
  error = '';
  paymentsData: Array<Record<string, unknown>> = [];
  transactionsData: Array<Record<string, unknown>> = [];
  riskIndicators: Array<{
    name: string;
    points: number;
    explanation: string;
    severity: string;
  }> = [];
  recommendations: string[] = [];

  get payments() {
    return this.paymentsData as Array<any>;
  }

  get transactions() {
    return this.transactionsData as Array<any>;
  }

  get profileName(): string {
    return String(this.profile['name'] || 'Borrower Details');
  }

  get borrowerId(): string {
    return String(this.profile['borrowerId'] || this.id);
  }

  get borrowerName(): string {
    return String(this.profile['name'] || '-');
  }

  get email(): string {
    return String(this.profile['email'] || '-');
  }

  get employmentType(): string {
    return String(this.profile['employmentType'] || '-');
  }

  get monthlyIncome(): number {
    return Number(this.profile['monthlyIncome'] || 0);
  }

  get loanAmount(): number {
    return Number(this.profile['loanAmount'] || 0);
  }

  get emiAmount(): number {
    return Number(this.profile['emiAmount'] || 0);
  }

  get outstandingBalance(): number {
    return Number(this.profile['outstandingBalance'] || 0);
  }

  get interestRate(): string {
    return String(this.profile['interestRate'] || '-');
  }

  get nextEmiDate(): string {
    return String(this.profile['nextEmiDate'] || '');
  }

  get riskCategory(): string {
    return String(this.profile['riskCategory'] || '');
  }

  get riskScore(): number {
    const value = Number(this.profile['riskScore']);
    return Number.isFinite(value) ? value : 0;
  }

  riskChart: ChartConfiguration<'line'>['data'] = {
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

  riskOptions: ChartConfiguration<'line'>['options'] = {
    plugins: { legend: { display: false } },
    scales: { y: { beginAtZero: true, max: 100 } },
  };

  ngOnInit() {
    this.borrowers.details(this.id).subscribe({
      next: (r) =>
        (this.profile = unwrap<Record<string, unknown>>(r, {})),
      error: () =>
        (this.error = 'Unable to load borrower details.'),
    });

    this.borrowers.overview(this.id).subscribe((r) => {
      const overview = unwrap<Record<string, unknown>>(r, {});
      if (Object.keys(overview).length) {
        this.profile = { ...this.profile, ...overview };
      }

      const actionValue = (
        overview['recommendedActions'] ||
        overview['recommendations']
      ) as unknown;
      this.recommendations = Array.isArray(actionValue)
        ? actionValue.map(String)
        : [];
    });

    this.paymentService.forBorrower(this.id).subscribe((r) => {
      this.paymentsData = arrayFrom(r).map(
        (x) => x as Record<string, unknown>,
      );
    });

    this.transactionService.forBorrower(this.id).subscribe((r) => {
      this.transactionsData = arrayFrom(r).map(
        (x) => x as Record<string, unknown>,
      );
    });

    this.risks.borrower(this.id).subscribe((r) => {
      const risk = unwrap<Record<string, unknown>>(r, {});
      const factors = (
        risk['riskFactors'] ||
        risk['indicators']
      ) as unknown[];

      if (Array.isArray(factors)) {
        this.riskIndicators = factors.map((x: unknown) => {
          const f = x as Record<string, unknown>;
          return {
            name: String(
              f['name'] ||
                f['signalName'] ||
                f['factor'] ||
                'Risk factor',
            ),
            points: Number(
              f['points'] ||
                f['pointsContributed'] ||
                0,
            ),
            explanation: String(
              f['explanation'] ||
                f['description'] ||
                '',
            ),
            severity: String(f['severity'] || 'MEDIUM'),
          };
        });
      }
    });

    this.risks.history(this.id).subscribe((r) => {
      const rows = arrayFrom(r);
      this.riskChart = {
        labels: rows.map((x, i) => {
          const v = x as Record<string, unknown>;
          return String(
            v['date'] ||
              v['calculatedAt'] ||
              v['createdAt'] ||
              `Period ${i + 1}`,
          );
        }),
        datasets: [
          {
            data: rows.map(
              (x) =>
                Number(
                  (x as Record<string, unknown>)['riskScore'] || 0,
                ),
            ),
            borderColor: '#3157d5',
            backgroundColor: 'rgba(49,87,213,.08)',
            fill: true,
            tension: 0.35,
          },
        ],
      };
    });
  }
}
