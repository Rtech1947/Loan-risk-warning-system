export type RiskCategory = 'LOW' | 'WATCHLIST' | 'HIGH' | 'HIGH_RISK' | 'CRITICAL';
export type AlertStatus = 'OPEN' | 'IN_PROGRESS' | 'RESOLVED';
export type UserRole = 'ANALYST' | 'BORROWER';

export interface User {
  id: number;
  name: string;
  email: string;
  role: UserRole;
  borrowerId?: number;
}

export interface AuthResponse {
  token: string;
  accessToken?: string;
  user?: User;
  data?: { token?: string; accessToken?: string; user?: User };
}

export interface Borrower {
  id: number;
  borrowerId?: string;
  name: string;
  email?: string;
  employmentType?: string;
  monthlyIncome?: number;
  loanAmount?: number;
  emiAmount?: number;
  outstandingBalance?: number;
  creditUtilization?: number;
  riskScore?: number;
  riskCategory?: string;
  nextEmiDate?: string;
  loanStatus?: string;
}

export interface DashboardSummary {
  totalBorrowers: number;
  lowRisk: number;
  watchlist: number;
  highRisk: number;
  critical: number;
  openAlerts: number;
  [key: string]: unknown;
}

export interface RiskDistributionItem {
  category: string;
  count: number;
  label?: string;
  value?: number;
}

export interface ApiAlert {
  id: number;
  borrowerId: number;
  borrowerName?: string;
  riskScore?: number;
  riskCategory?: string;
  severity?: string;
  alertDate?: string;
  status?: AlertStatus | string;
  recommendedAction?: string;
  reasons?: string[];
  [key: string]: unknown;
}

export interface AiChatResponse {
  answer?: string;
  response?: string;
  message?: string;
  provider?: string;
  source?: string;
  data?: { answer?: string; response?: string; message?: string; provider?: string; source?: string };
}
