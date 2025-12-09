import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, BehaviorSubject, tap, map } from 'rxjs';
import { Reading } from '../../shared/models/reading.model';

@Injectable({
  providedIn: 'root'
})
export class ReadingService {
  private apiUrl = 'http://localhost:3000/readings';
  private readingsSubject = new BehaviorSubject<Reading[]>([]);
  readings$ = this.readingsSubject.asObservable();

  constructor(private http: HttpClient) {
    this.loadReadings();
  }

  private loadReadings(): void {
    this.http.get<Reading[]>(this.apiUrl).subscribe(readings => {
      this.readingsSubject.next(readings);
    });
  }

  getReadings(): Observable<Reading[]> {
    return this.http.get<Reading[]>(this.apiUrl);
  }

  getReadingById(id: string): Observable<Reading> {
    return this.http.get<Reading>(`${this.apiUrl}/${id}`);
  }

  getReadingsByUserId(userId: string): Observable<Reading[]> {
    return this.getReadings().pipe(
      map(readings => readings.filter(r => r.userId === userId))
    );
  }

  getReadingByBookAndUser(bookId: string, userId: string): Observable<Reading | undefined> {
    return this.getReadings().pipe(
      map(readings => readings.find(r => r.bookId === bookId && r.userId === userId))
    );
  }

  addReading(reading: Partial<Reading>): Observable<Reading> {
    const newReading = {
      ...reading,
      id: `reading_${Date.now()}`,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    };
    return this.http.post<Reading>(this.apiUrl, newReading).pipe(
      tap(() => this.loadReadings())
    );
  }

  updateReading(id: string, reading: Partial<Reading>): Observable<Reading> {
    return this.http.patch<Reading>(`${this.apiUrl}/${id}`, {
      ...reading,
      updatedAt: new Date().toISOString()
    }).pipe(
      tap(() => this.loadReadings())
    );
  }

  deleteReading(id: string): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/${id}`).pipe(
      tap(() => this.loadReadings())
    );
  }

  getStatistics(userId: string): Observable<any> {
    return this.getReadingsByUserId(userId).pipe(
      map(readings => ({
        toRead: readings.filter(r => r.status === 'to-read').length,
        reading: readings.filter(r => r.status === 'reading').length,
        completed: readings.filter(r => r.status === 'completed').length,
        abandoned: readings.filter(r => r.status === 'abandoned').length,
        totalPages: readings.reduce((sum, r) => sum + r.currentPage, 0)
      }))
    );
  }
}
