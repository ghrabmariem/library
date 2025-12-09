import { Component, OnInit, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute } from '@angular/router';
import { HttpClient } from '@angular/common/http';
import { Review } from '../../../shared/models/review.model';
import { RatingStarsPipe } from '../../../shared/pipes/rating-stars.pipe';

@Component({
  selector: 'app-book-reviews',
  standalone: true,
  imports: [CommonModule, RatingStarsPipe],
  templateUrl: './book-reviews.component.html',
  styleUrls: ['./book-reviews.component.css']
})
export class BookReviewsComponent implements OnInit {
  reviews = signal<Review[]>([]);
  loading = signal(true);

  constructor(
    private route: ActivatedRoute,
    private http: HttpClient
  ) {}

  ngOnInit(): void {
    const bookId = this.route.parent?.snapshot.paramMap.get('id');
    if (bookId) {
      this.loadReviews(bookId);
    }
  }

  private loadReviews(bookId: string): void {
    this.http.get<Review[]>(`http://localhost:3000/reviews?bookId=${bookId}`)
      .subscribe({
        next: (reviews) => {
          this.reviews.set(reviews);
          this.loading.set(false);
        },
        error: () => this.loading.set(false)
      });
  }
}