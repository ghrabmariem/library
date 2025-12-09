import { Component, OnInit, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { HttpClient } from '@angular/common/http';

@Component({
  selector: 'app-admin-books',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './admin-books.component.html',
  styleUrl: './admin-books.component.css'
})
export class AdminBooksComponent implements OnInit {
  books = signal<any[]>([]);
  loading = signal(true);

  constructor(private http: HttpClient) {}

  ngOnInit(): void {
    this.loadBooks();
  }

  private loadBooks(): void {
    this.http.get<any[]>('http://localhost:3000/books').subscribe({
      next: (books) => {
        this.books.set(books);
        this.loading.set(false);
      }
    });
  }

  deleteBook(id: string): void {
    if (!confirm('Delete this book?')) return;
    this.http.delete(`http://localhost:3000/books/${id}`).subscribe({
      next: () => {
        this.loadBooks();
      }
    });
  }
}
