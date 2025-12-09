import { Routes } from '@angular/router';

export const ADMIN_ROUTES: Routes = [
  {
    path: '',
    loadComponent: () => import('./admin-dashboard/admin-dashboard.component').then(m => m.AdminDashboardComponent)
  },
  {
    path: 'books',
    loadComponent: () => import('./admin-books/admin-books.component').then(m => m.AdminBooksComponent)
  },
  {
    path: 'users',
    loadComponent: () => import('./admin-users/admin-users.component').then(m => m.AdminUsersComponent)
  },
  {
    path: 'statistics',
    loadComponent: () => import('./admin-statistics/admin-statistics.component').then(m => m.AdminStatisticsComponent)
  }
];
