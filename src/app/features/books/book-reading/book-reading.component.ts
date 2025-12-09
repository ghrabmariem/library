import { Component, OnInit, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute } from '@angular/router';
import { HttpClient } from '@angular/common/http';
import { Reading, ReadingStatus } from '../../../shared/models/reading.model';

@Component({
  selector: 'app-book-reading',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './book-reading.component.html',
  styleUrls: ['./book-reading.component.css']
})
export class BookReadingComponent implements OnInit {
  reading = signal<Reading | null>(null);
  bookId = '';
  currentPage = 0;
  totalPages = 0;
  notes = '';

  constructor(
    private route: ActivatedRoute,
    private http: HttpClient
  ) {}

  ngOnInit(): void {
    this.bookId = this.route.parent?.snapshot.paramMap.get('id') || '';
    this.loadReading();
  }

  private loadReading(): void {
    this.http.get<Reading[]>(`http://localhost:3000/readings?bookId=${this.bookId}&userId=user_1`)
      .subscribe(readings => {
        if (readings.length > 0) {
          this.reading.set(readings[0]);
          this.currentPage = readings[0].currentPage;
          this.notes = readings[0].notes;
        }
      });
  }

  updateStatus(status: ReadingStatus): void {
    if (!this.reading()) return;

    const updated = {
      ...this.reading()!,
      status,
      updatedAt: new Date().toISOString()
    };

    this.http.patch(`http://localhost:3000/readings/${this.reading()!.id}`, updated)
      .subscribe(() => {
        this.reading.set(updated);
        alert('✅ Statut mis à jour !');
      });
  }

  updateProgress(): void {
    if (!this.reading()) return;

    const progress = Math.round((this.currentPage / this.totalPages) * 100);
    const updated = {
      ...this.reading()!,
      currentPage: this.currentPage,
      progress,
      updatedAt: new Date().toISOString()
    };

    this.http.patch(`http://localhost:3000/readings/${this.reading()!.id}`, updated)
      .subscribe(() => {
        this.reading.set(updated);
        alert('✅ Progression mise à jour !');
      });
  }

  saveNotes(): void {
    if (!this.reading()) return;

    const updated = {
      ...this.reading()!,
      notes: this.notes,
      updatedAt: new Date().toISOString()
    };

    this.http.patch(`http://localhost:3000/readings/${this.reading()!.id}`, updated)
      .subscribe(() => {
        this.reading.set(updated);
        alert('✅ Notes sauvegardées !');
      });
  }
}