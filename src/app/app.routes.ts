import { Routes } from '@angular/router';
import { authGuard } from './core/guards/auth.guard';
import { adminGuard } from './core/guards/admin.guard';
import { canDeactivateGuard } from './core/guards/pending-changes.guard';
import { BookResolver } from './core/resolvers/book.resolver';

export const routes: Routes = [
  {
    path: '',
    redirectTo: '/books',
    pathMatch: 'full'
  },
  {
    path: 'login',
    loadComponent: () => import('./features/auth/login/login.component').then(m => m.LoginComponent)
  },
  {
    path: 'books',
    canActivate: [authGuard],
    children: [
      {
        path: '',
        loadComponent: () => import('./features/books/book-list/book-list.component').then(m => m.BookListComponent)
      },
      {
        path: 'add',
        canActivate: [adminGuard],
        loadComponent: () => import('./features/books/add-book/add-book.component').then(m => m.AddBookComponent),
        canDeactivate: [canDeactivateGuard]
      },
      {
        path: ':id',
        resolve: { book: BookResolver },
        children: [
          {
            path: '',
            loadComponent: () => import('./features/books/book-detail/book-detail.component').then(m => m.BookDetailComponent),
            canDeactivate: [canDeactivateGuard]
          },
          {
            path: 'overview',
            loadComponent: () => import('./features/books/book-overview/book-overview.component').then(m => m.BookOverviewComponent)
          },
          {
            path: 'reviews',
            loadComponent: () => import('./features/books/book-reviews/book-reviews.component').then(m => m.BookReviewsComponent)
          },
          {
            path: 'reading',
            loadComponent: () => import('./features/books/book-reading/book-reading.component').then(m => m.BookReadingComponent)
          }
        ]
      }
    ]
  },
  {
    path: 'reading',
    canActivate: [authGuard],
    loadComponent: () => import('./features/reading/reading-list/reading-list.component').then(m => m.ReadingListComponent)
  },
  {
    path: 'dashboard',
    canActivate: [authGuard],
    loadComponent: () => import('./features/dashboard/dashboard.component').then(m => m.DashboardComponent)
  },
  {
    path: 'admin',
    canActivate: [authGuard, adminGuard],
    loadChildren: () => import('./features/admin/admin.routes').then(m => m.ADMIN_ROUTES)
  },
  {
    path: '**',
    redirectTo: '/books'
  }
];
