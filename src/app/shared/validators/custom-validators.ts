import { AbstractControl, ValidationErrors, AsyncValidatorFn } from '@angular/forms';
import { Observable, of, map, delay } from 'rxjs';
import { BookService } from '../../core/services/book.service';

export class CustomValidators {
  
  // Validator ISBN (10 ou 13 chiffres)
  static isbnValidator() {
    return (control: AbstractControl): ValidationErrors | null => {
      if (!control.value) return null;
      
      const isbn = control.value.replace(/[^0-9]/g, '');
      const isValid = isbn.length === 10 || isbn.length === 13;
      
      return isValid ? null : { invalidIsbn: true };
    };
  }

  // Async Validator pour vérifier si ISBN existe déjà
  static isbnExistsValidator(bookService: BookService): AsyncValidatorFn {
    return (control: AbstractControl): Observable<ValidationErrors | null> => {
      if (!control.value) {
        return of(null);
      }

      return bookService.isbnExists(control.value).pipe(
        delay(500), // Simule un délai réseau
        map(exists => exists ? { isbnExists: true } : null)
      );
    };
  }

  // Validator pour nombre de pages
  static pageCountValidator() {
    return (control: AbstractControl): ValidationErrors | null => {
      const value = control.value;
      if (!value) return null;
      
      return value > 0 && value < 10000 ? null : { invalidPageCount: true };
    };
  }

  // Validator pour empêcher les dates futures
  static noFutureDate() {
    return (control: AbstractControl): ValidationErrors | null => {
      if (!control.value) return null;
      
      const inputDate = new Date(control.value);
      const today = new Date();
      today.setHours(0, 0, 0, 0);
      
      return inputDate > today ? { futureDate: true } : null;
    };
  }

  // Validator pour URL d'image
  static imageUrlValidator() {
    return (control: AbstractControl): ValidationErrors | null => {
      if (!control.value) return null;
      
      const urlPattern = /^https?:\/\/.+\.(jpg|jpeg|png|gif|webp)$/i;
      const isValidUrl = urlPattern.test(control.value) || 
                        control.value.includes('placeholder') ||
                        control.value.includes('covers.openlibrary.org');
      
      return isValidUrl ? null : { invalidUrl: true };
    };
  }

  // Validator pour notation (1-5)
  static ratingValidator() {
    return (control: AbstractControl): ValidationErrors | null => {
      const value = control.value;
      if (!value) return null;
      
      return value >= 1 && value <= 5 ? null : { invalidRating: true };
    };
  }
}