import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'authorList',
  standalone: true
})
export class AuthorListPipe implements PipeTransform {
  transform(authors: string[]): string {
    if (!authors || authors.length === 0) return 'Auteur inconnu';
    if (authors.length === 1) return authors[0];
    if (authors.length === 2) return authors.join(' et ');
    return `${authors[0]} et ${authors.length - 1} autre(s)`;
  }
}