import { Component, OnInit, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink, Router } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { BookService } from '../../../core/services/book.service';
import { AuthService } from '../../../core/services/auth.service';
import { Book } from '../../../shared/models/book.model';
import { BookCardComponent } from '../book-card/book-card.component';

@Component({
  selector: 'app-book-list',
  standalone: true,
  imports: [CommonModule, RouterLink, FormsModule, BookCardComponent],
  templateUrl: './book-list.component.html',
  styleUrls: ['./book-list.component.css']
})
export class BookListComponent implements OnInit {
  books = signal<Book[]>([]);
  filteredBooks = signal<Book[]>([]);
  loading = signal(false);
  searchTerm = '';
  selectedCategory = '';

  constructor(
    private bookService: BookService,
    private router: Router,
    public authService: AuthService
  ) {}

  ngOnInit(): void {
    this.loadBooks();
  }

  loadBooks(): void {
    this.loading.set(true);
    this.bookService.getBooks().subscribe({
      next: (books) => {
        this.books.set(books);
        this.filteredBooks.set(books);
        this.loading.set(false);
      },
      error: (err) => {
        console.error('Erreur de chargement:', err);
        this.loading.set(false);
      }
    });
  }

  onSearch(): void {
    this.applyFilters();
  }

  onFilterChange(): void {
    this.applyFilters();
  }

  onViewDetails(bookId: string): void {
    this.router.navigate(['/books', bookId]);
  }

  private applyFilters(): void {
    let result = this.books();

    if (this.searchTerm) {
      const term = this.searchTerm.toLowerCase();
      result = result.filter(book =>
        book.title.toLowerCase().includes(term) ||
        book.authors.some(a => a.toLowerCase().includes(term))
      );
    }

    if (this.selectedCategory) {
      result = result.filter(book => book.categoryId === this.selectedCategory);
    }

    this.filteredBooks.set(result);
  }
}