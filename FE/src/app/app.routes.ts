import { Routes } from '@angular/router';
import { authGuard } from './core/guards/auth.guard';
import { roleGuard } from './core/guards/role.guard';
import { LoginComponent } from './features/login/login.component';
import { MainLayoutComponent } from './layout/main-layout.component';

export const routes: Routes = [
  { path: 'login', component: LoginComponent },
  {
    path: '',
    component: MainLayoutComponent,
    canActivate: [authGuard],
    children: [
      { path: '', redirectTo: 'dashboard', pathMatch: 'full' },
      { path: 'dashboard', loadComponent: () => import('./features/dashboard/dashboard.component').then(m => m.DashboardComponent) },
      { path: 'borrowers', canActivate: [roleGuard(['ANALYST'])], loadComponent: () => import('./features/borrowers/borrower-list.component').then(m => m.BorrowerListComponent) },
      { path: 'borrowers/:id', canActivate: [roleGuard(['ANALYST', 'BORROWER'])], loadComponent: () => import('./features/borrowers/borrower-details.component').then(m => m.BorrowerDetailsComponent) },
      { path: 'risk-alerts', canActivate: [roleGuard(['ANALYST'])], loadComponent: () => import('./features/risk-alerts/risk-alerts.component').then(m => m.RiskAlertsComponent) },
      { path: 'ai-assistant', canActivate: [roleGuard(['ANALYST'])], loadComponent: () => import('./features/ai-assistant/ai-assistant.component').then(m => m.AiAssistantComponent) },
      { path: 'my-account', loadComponent: () => import('./features/my-account/my-account.component').then(m => m.MyAccountComponent) }
    ]
  },
  { path: '**', redirectTo: 'dashboard' }
];
