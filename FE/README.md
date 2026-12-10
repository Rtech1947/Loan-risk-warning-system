# Loan Default Risk Early Warning System

A responsive Angular 17 frontend for loan default risk monitoring, borrower management, alert workflows, and backend-powered AI explanations.

## Features
- JWT authentication with analyst and borrower roles
- Role-protected navigation and HTTP authorization interceptor
- Analyst dashboard with risk charts and priority borrower views
- Borrower search, filtering, sorting, details, risk indicators, and history
- Alert filtering and status updates
- Backend-only AI chat for borrower risk explanations
- Responsive fintech UI with loading, error, and empty states

## Technology
- Angular 17 standalone components
- TypeScript and Reactive Forms
- Angular Material, Bootstrap 5, Chart.js, and ng2-charts
- RxJS and Angular Router

## Installation
```powershell
npm install
```

## Development server
```powershell
npm start
```
Open `http://localhost:4200`.

## Backend configuration
Configure `src/environments/environment.ts`:
```typescript
export const environment = {
  production: false,
  apiBaseUrl: 'http://localhost:5000/api'
};
```

## Demo credentials
| Role | Email | Password |
|---|---|---|
| Analyst | analyst@demo.com | Analyst@123 |
| Borrower | borrower@demo.com | Borrower@123 |

## Application flow
1. Sign in at `/login`.
2. Analysts use `/dashboard`, `/borrowers`, `/risk-alerts`, and `/ai-assistant`.
3. Borrowers use `/dashboard` and borrower-specific loan information.
4. `/my-account` is available to authenticated users.
