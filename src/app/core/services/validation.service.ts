import { Injectable } from '@angular/core';
import { AbstractControl } from '@angular/forms';

@Injectable({
  providedIn: 'root'
})
export class ValidationService {
  getErrorMessage(control: AbstractControl | null): string {
    if (!control || !control.errors || !control.touched) {
      return '';
    }

    const errors = control.errors;

    if (errors['required']) return 'Ce champ est requis';
    if (errors['minlength']) {
      return `Minimum ${errors['minlength'].requiredLength} caractères`;
    }
    if (errors['maxlength']) {
      return `Maximum ${errors['maxlength'].requiredLength} caractères`;
    }
    if (errors['email']) return 'Email invalide';
    if (errors['pattern']) return 'Format invalide';
    if (errors['min']) return `Valeur minimum: ${errors['min'].min}`;
    if (errors['max']) return `Valeur maximum: ${errors['max'].max}`;
    if (errors['invalidIsbn']) return 'ISBN invalide (10 ou 13 chiffres)';
    if (errors['isbnExists']) return 'Cet ISBN existe déjà';
    if (errors['futureDate']) return 'La date ne peut pas être dans le futur';
    if (errors['invalidPageCount']) return 'Le nombre de pages doit être positif';
    if (errors['invalidUrl']) return 'URL invalide';

    return 'Valeur invalide';
  }
}