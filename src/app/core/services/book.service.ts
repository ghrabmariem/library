import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, BehaviorSubject, tap, map } from 'rxjs';
import { Book } from '../../shared/models/book.model';

@Injectable({
  providedIn: 'root'
})
export class BookService {
  private apiUrl = 'http://localhost:3000/books';
  private booksSubject = new BehaviorSubject<Book[]>([]);
  books$ = this.booksSubject.asObservable();

  constructor(private http: HttpClient) {
    this.loadBooks();
  }

  private loadBooks(): void {
    this.http.get<Book[]>(this.apiUrl).subscribe(books => {
      this.booksSubject.next(books);
    });
  }

  getBooks(): Observable<Book[]> {
    return this.http.get<Book[]>(this.apiUrl);
  }

  getBookById(id: string): Observable<Book> {
    return this.http.get<Book>(`${this.apiUrl}/${id}`);
  }

  addBook(book: Partial<Book>): Observable<Book> {
    const newBook = {
      ...book,
      id: `book_${Date.now()}`,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    };
    return this.http.post<Book>(this.apiUrl, newBook).pipe(
      tap(() => this.loadBooks())
    );
  }

  updateBook(id: string, book: Partial<Book>): Observable<Book> {
    return this.http.patch<Book>(`${this.apiUrl}/${id}`, {
      ...book,
      updatedAt: new Date().toISOString()
    }).pipe(
      tap(() => this.loadBooks())
    );
  }

  deleteBook(id: string): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/${id}`).pipe(
      tap(() => this.loadBooks())
    );
  }

  searchBooks(term: string): Observable<Book[]> {
    return this.getBooks().pipe(
      map(books => books.filter(book =>
        book.title.toLowerCase().includes(term.toLowerCase()) ||
        book.authors.some(author => author.toLowerCase().includes(term.toLowerCase()))
      ))
    );
  }

  isbnExists(isbn: string): Observable<boolean> {
    return this.getBooks().pipe(
      map(books => books.some(book => book.isbn === isbn))
    );
  }
}