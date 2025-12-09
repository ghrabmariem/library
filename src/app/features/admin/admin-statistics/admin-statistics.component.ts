import { Component, OnInit, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { HttpClient } from '@angular/common/http';

@Component({
  selector: 'app-admin-statistics',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './admin-statistics.component.html',
  styleUrl: './admin-statistics.component.css'
})
export class AdminStatisticsComponent implements OnInit {
  categoryStats = signal<any[]>([]);
  statusStats = signal<any[]>([]);
  loading = signal(true);

  constructor(private http: HttpClient) {}

  ngOnInit(): void {
    this.loadStats();
  }

  private loadStats(): void {
    Promise.all([
      this.http.get<any[]>('http://localhost:3000/books').toPromise(),
      this.http.get<any[]>('http://localhost:3000/readings').toPromise()
    ]).then(([books, readings]) => {
      this.calculateStats(books || [], readings || []);
      this.loading.set(false);
    });
  }

  private calculateStats(books: any[], readings: any[]): void {
    // Category stats
    const categoryMap = new Map<string, number>();
    books.forEach(book => {
      const cat = book.categoryId || 'Unknown';
      categoryMap.set(cat, (categoryMap.get(cat) || 0) + 1);
    });
    this.categoryStats.set(Array.from(categoryMap, ([id, count]) => ({ id, count })));

    // Status stats
    const statusMap = new Map<string, number>();
    readings.forEach(r => {
      statusMap.set(r.status, (statusMap.get(r.status) || 0) + 1);
    });
    this.statusStats.set(Array.from(statusMap, ([status, count]) => ({ status, count })));
  }
}
