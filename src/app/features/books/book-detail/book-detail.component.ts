import { Component, OnInit, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, Router, RouterLink, RouterOutlet } from '@angular/router';
import { BookService } from '../../../core/services/book.service';
import { Book } from '../../../shared/models/book.model';
import { RatingStarsPipe } from '../../../shared/pipes/rating-stars.pipe';
import { BookCategoryPipe } from '../../../shared/pipes/book-category.pipe';
import { AuthorListPipe } from '../../../shared/pipes/author-list.pipe';
import { CanComponentDeactivate } from '../../../core/guards/pending-changes.guard';
import { Observable } from 'rxjs';

@Component({
  selector: 'app-book-detail',
  standalone: true,
  imports: [
    CommonModule, 
    RouterLink, 
    RouterOutlet,
    RatingStarsPipe,
    BookCategoryPipe,
    AuthorListPipe
  ],
  templateUrl: './book-detail.component.html',
  styleUrls: ['./book-detail.component.css']
})
export class BookDetailComponent implements OnInit, CanComponentDeactivate {
  book = signal<Book | null>(null);
  loading = signal(true);
  activeTab = signal('overview');
  isEditing = signal(false);

  constructor(
    private route: ActivatedRoute,
    private bookService: BookService,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.route.paramMap.subscribe(params => {
      const id = params.get('id');
      if (id) {
        this.loadBook(id);
      }
    });

    // Détection de la route active
    this.route.url.subscribe(segments => {
      if (segments.length > 1) {
        this.activeTab.set(segments[1].path);
      }
    });
  }

  private loadBook(id: string): void {
    this.loading.set(true);
    this.bookService.getBookById(id).subscribe({
      next: (book) => {
        this.book.set(book);
        this.loading.set(false);
      },
      error: (err) => {
        console.error('Erreur de chargement:', err);
        this.loading.set(false);
      }
    });
  }

  deleteBook(): void {
    const currentBook = this.book();
    if (!currentBook || !confirm('Are you sure you want to delete this book?')) {
      return;
    }

    this.bookService.deleteBook(currentBook.id).subscribe({
      next: () => {
        this.router.navigate(['/books']);
      },
      error: (err) => {
        console.error('Error deleting book:', err);
      }
    });
  }

  editBook(): void {
    this.isEditing.set(true);
  }

  onImageError(event: any): void {
    event.target.src = 'https://via.placeholder.com/400x600?text=📚+Livre';
  }

  canDeactivate(): boolean {
    if (this.isEditing()) {
      return confirm('You have unsaved changes. Are you sure you want to leave?');
    }
    return true;
  }
}