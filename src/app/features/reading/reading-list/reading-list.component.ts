import { Component, OnInit, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { HttpClient } from '@angular/common/http';
import { ReadingStatusPipe } from '../../../shared/pipes/reading-status.pipe';
import { ReadingProgressPipe } from '../../../shared/pipes/reading-progress.pipe';
import { AuthService } from '../../../core/services/auth.service';

@Component({
  selector: 'app-reading-list',
  standalone: true,
  imports: [CommonModule, ReadingStatusPipe, ReadingProgressPipe],
  templateUrl: './reading-list.component.html',
  styleUrl: './reading-list.component.css'
})
export class ReadingListComponent implements OnInit {
  readings = signal<any[]>([]);
  loading = signal(true);
  selectedStatus = signal<string | null>(null);

  constructor(
    private http: HttpClient,
    private authService: AuthService
  ) {}

  ngOnInit(): void {
    this.loadReadings();
  }

  private loadReadings(): void {
    const userId = this.authService.currentUser()?.id || 'user_1';
    this.http.get<any[]>(`http://localhost:3000/readings?userId=${userId}`).subscribe({
      next: (readings) => {
        this.readings.set(readings);
        this.loading.set(false);
      }
    });
  }

  getReadingsByStatus(status: string): any[] {
    return this.readings().filter(r => r.status === status);
  }

  deleteReading(id: string): void {
    if (!confirm('Delete this reading?')) return;
    this.http.delete(`http://localhost:3000/readings/${id}`).subscribe({
      next: () => {
        this.loadReadings();
      }
    });
  }
}
