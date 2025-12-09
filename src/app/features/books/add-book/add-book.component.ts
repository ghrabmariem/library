import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, FormGroup, FormArray, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { BookService } from '../../../core/services/book.service';
import { ValidationService } from '../../../core/services/validation.service';
import { CustomValidators } from '../../../shared/validators/custom-validators';
import { CanComponentDeactivate } from '../../../core/guards/pending-changes.guard';
import { AutoFocusDirective } from '../../../shared/directives/auto-focus.directive';
import { Observable } from 'rxjs';

@Component({
  selector: 'app-add-book',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, AutoFocusDirective],
  templateUrl: './add-book.component.html',
  styleUrls: ['./add-book.component.css']
})
export class AddBookComponent implements OnInit, CanComponentDeactivate {
  bookForm!: FormGroup;
  private formSubmitted = false;
  isSubmitting = false;

  categories = [
    { id: 'fiction', label: 'Fiction' },
    { id: 'science', label: 'Science' },
    { id: 'history', label: 'History' },
    { id: 'fantasy', label: 'Fantasy' },
    { id: 'mystery', label: 'Mystery' }
  ];

  languages = ['English', 'French', 'Spanish', 'German', 'Italian'];

  constructor(
    private fb: FormBuilder,
    private bookService: BookService,
    public validationService: ValidationService,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.initForm();
  }

  private initForm(): void {
    this.bookForm = this.fb.group({
      title: ['', [Validators.required, Validators.minLength(2)]],
      authors: this.fb.array([
        this.fb.control('', Validators.required)
      ]),
      isbn: ['', 
        [Validators.required, CustomValidators.isbnValidator()],
        [CustomValidators.isbnExistsValidator(this.bookService)]
      ],
      pageCount: ['', [Validators.required, CustomValidators.pageCountValidator()]],
      publishedDate: ['', [Validators.required, CustomValidators.noFutureDate()]],
      categoryId: ['', Validators.required],
      description: ['', [Validators.maxLength(1000)]],
      coverImage: ['', CustomValidators.imageUrlValidator()],
      language: ['en'],
      publisher: ['']
    });
  }

  get authors(): FormArray {
    return this.bookForm.get('authors') as FormArray;
  }

  addAuthor(): void {
    this.authors.push(this.fb.control('', Validators.required));
  }

  removeAuthor(index: number): void {
    if (this.authors.length > 1) {
      this.authors.removeAt(index);
    }
  }

  onSubmit(): void {
    if (this.bookForm.invalid) {
      this.markFormGroupTouched(this.bookForm);
      return;
    }

    this.isSubmitting = true;
    const bookData = {
      ...this.bookForm.value,
      averageRating: 0,
      ratingsCount: 0
    };

    this.bookService.addBook(bookData).subscribe({
      next: () => {
        this.formSubmitted = true;
        alert('✅ Livre ajouté avec succès !');
        this.router.navigate(['/books']);
      },
      error: (err) => {
        this.isSubmitting = false;
        alert('❌ Erreur lors de l\'ajout du livre');
        console.error(err);
      }
    });
  }

  onCancel(): void {
    if (this.bookForm.dirty && !confirm('Voulez-vous vraiment annuler ? Les modifications seront perdues.')) {
      return;
    }
    this.router.navigate(['/books']);
  }

  canDeactivate(): boolean {
    if (this.bookForm.dirty && !this.formSubmitted) {
      return confirm('You have unsaved changes. Are you sure you want to leave?');
    }
    return true;
  }

  private markFormGroupTouched(formGroup: FormGroup): void {
    Object.keys(formGroup.controls).forEach(key => {
      const control = formGroup.get(key);
      control?.markAsTouched();

      if (control instanceof FormGroup) {
        this.markFormGroupTouched(control);
      } else if (control instanceof FormArray) {
        control.controls.forEach(c => {
          c.markAsTouched();
        });
      }
    });
  }
}