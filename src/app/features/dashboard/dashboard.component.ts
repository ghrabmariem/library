import { Component, OnInit, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { HttpClient } from '@angular/common/http';
import { forkJoin } from 'rxjs';
import { Book } from '../../shared/models/book.model';
import { Reading } from '../../shared/models/reading.model';
import { ReadingStatusPipe } from '../../shared/pipes/reading-status.pipe';
import { AuthService } from '../../core/services/auth.service';

interface DashboardStats {
  totalBooks: number;
  booksToRead: number;
  booksReading: number;
  booksCompleted: number;
  totalPages: number;
  averageRating: number;
}

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [CommonModule, RouterLink, ReadingStatusPipe],
  templateUrl: './dashboard.component.html',
  styleUrls: ['./dashboard.component.css']
})
export class DashboardComponent implements OnInit {
  stats = signal<DashboardStats>({
    totalBooks: 0,
    booksToRead: 0,
    booksReading: 0,
    booksCompleted: 0,
    totalPages: 0,
    averageRating: 0
  });
  loading = signal(true);
  recentReadings = signal<any[]>([]);

  constructor(private http: HttpClient, public authService: AuthService) {}

  ngOnInit(): void {
    this.loadDashboardData();
  }

  private loadDashboardData(): void {
    forkJoin({
      books: this.http.get<Book[]>('http://localhost:3000/books'),
      readings: this.http.get<Reading[]>('http://localhost:3000/readings?userId=user_1')
    }).subscribe({
      next: ({ books, readings }) => {
        this.calculateStats(books, readings);
        this.recentReadings.set(readings.slice(0, 5));
        this.loading.set(false);
      },
      error: () => this.loading.set(false)
    });
  }

  private calculateStats(books: Book[], readings: Reading[]): void {
    const stats: DashboardStats = {
      totalBooks: books.length,
      booksToRead: readings.filter(r => r.status === 'to-read').length,
      booksReading: readings.filter(r => r.status === 'reading').length,
      booksCompleted: readings.filter(r => r.status === 'completed').length,
      totalPages: books.reduce((sum, book) => sum + book.pageCount, 0),
      averageRating: books.reduce((sum, book) => sum + book.averageRating, 0) / books.length
    };
    this.stats.set(stats);
  }
}