import { Component, OnInit, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { HttpClient } from '@angular/common/http';

@Component({
  selector: 'app-admin-dashboard',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './admin-dashboard.component.html',
  styleUrl: './admin-dashboard.component.css'
})
export class AdminDashboardComponent implements OnInit {
  stats = signal({
    totalUsers: 0,
    totalBooks: 0,
    totalReviews: 0,
    activeReadings: 0
  });
  loading = signal(true);

  constructor(private http: HttpClient) {}

  ngOnInit(): void {
    this.loadStats();
  }

  private loadStats(): void {
    Promise.all([
      this.http.get<any[]>('http://localhost:3000/users').toPromise(),
      this.http.get<any[]>('http://localhost:3000/books').toPromise(),
      this.http.get<any[]>('http://localhost:3000/reviews').toPromise(),
      this.http.get<any[]>('http://localhost:3000/readings').toPromise()
    ]).then(([users, books, reviews, readings]) => {
      this.stats.set({
        totalUsers: users?.length || 0,
        totalBooks: books?.length || 0,
        totalReviews: reviews?.length || 0,
        activeReadings: readings?.filter(r => r.status === 'reading').length || 0
      });
      this.loading.set(false);
    });
  }
}
