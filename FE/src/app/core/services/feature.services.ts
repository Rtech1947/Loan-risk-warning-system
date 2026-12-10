import { Injectable } from '@angular/core';
import { ApiService } from './api.service';

@Injectable({ providedIn: 'root' })
export class DashboardService {
  constructor(private api: ApiService) {}

  summary = () => this.api.get<unknown>('/dashboard/summary');
  riskDistribution = () =>
    this.api.get<unknown>('/dashboard/risk-distribution');
  recentAlerts = () =>
    this.api.get<unknown>('/dashboard/recent-alerts');
}

@Injectable({ providedIn: 'root' })
export class BorrowerService {
  constructor(private api: ApiService) {}

  list(
    params: Record<string, string | number | boolean> = {},
  ) {
    return this.api.get<unknown>('/borrowers', params);
  }

  details(id: number | string) {
    return this.api.get<unknown>(`/borrowers/${id}`);
  }

  overview(id: number | string) {
    return this.api.get<unknown>(`/borrowers/${id}/overview`);
  }
}

@Injectable({ providedIn: 'root' })
export class LoanService {
  constructor(private api: ApiService) {}

  list(
    params: Record<string, string | number | boolean> = {},
  ) {
    return this.api.get<unknown>('/loans', params);
  }

  details(id: number | string) {
    return this.api.get<unknown>(`/loans/${id}`);
  }
}

@Injectable({ providedIn: 'root' })
export class PaymentService {
  constructor(private api: ApiService) {}

  list(
    params: Record<string, string | number | boolean> = {},
  ) {
    return this.api.get<unknown>('/payments', params);
  }

  forBorrower(id: number | string) {
    return this.api.get<unknown>(`/payments/borrower/${id}`);
  }
}

@Injectable({ providedIn: 'root' })
export class TransactionService {
  constructor(private api: ApiService) {}

  forBorrower(id: number | string) {
    return this.api.get<unknown>(
      `/transactions/borrower/${id}`,
    );
  }
}

@Injectable({ providedIn: 'root' })
export class RiskService {
  constructor(private api: ApiService) {}

  calculate(id: number | string) {
    return this.api.post<unknown>(`/risk/calculate/${id}`);
  }

  borrower(id: number | string) {
    return this.api.get<unknown>(`/risk/borrower/${id}`);
  }

  history(id: number | string) {
    return this.api.get<unknown>(`/risk/history/${id}`);
  }
}

@Injectable({ providedIn: 'root' })
export class AlertService {
  constructor(private api: ApiService) {}

  list(
    params: Record<string, string | number | boolean> = {},
  ) {
    return this.api.get<unknown>('/alerts', params);
  }

  details(id: number | string) {
    return this.api.get<unknown>(`/alerts/${id}`);
  }

  updateStatus(id: number | string, status: string) {
    return this.api.patch<unknown>(`/alerts/${id}/status`, {
      status,
    });
  }
}

@Injectable({ providedIn: 'root' })
export class AiService {
  constructor(private api: ApiService) {}

  explain(id: number | string) {
    return this.api.post<unknown>(`/ai/explain/${id}`, {});
  }

  chat(borrowerId: number, question: string) {
    return this.api.post<unknown>('/ai/chat', {
      borrowerId,
      question,
    });
  }
}
