import { Component, Input, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { Book } from '../../../shared/models/book.model';
import { BookCategoryPipe } from '../../../shared/pipes/book-category.pipe';
import { AuthorListPipe } from '../../../shared/pipes/author-list.pipe';
import { RatingStarsPipe } from '../../../shared/pipes/rating-stars.pipe';

@Component({
  selector: 'app-book-card',
  standalone: true,
  imports: [
    CommonModule, 
    RouterModule, 
    BookCategoryPipe,
    AuthorListPipe,
    RatingStarsPipe
  ],
  templateUrl: './book-card.component.html',
  styleUrls: ['./book-card.component.css']
})
export class BookCardComponent {
  @Input() book!: Book;
  @Output() viewDetails = new EventEmitter<string>();

  onImageError(event: any): void {
    event.target.src = 'https://via.placeholder.com/300x400?text=📚+Livre';
  }

  onViewDetails(): void {
    this.viewDetails.emit(this.book.id);
  }

  getAuthorsDisplay(): string {
    return this.book.authors.join(', ');
  }
}