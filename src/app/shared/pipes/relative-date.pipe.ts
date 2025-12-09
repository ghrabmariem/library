import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'relativeDate',
  standalone: true
})
export class RelativeDatePipe implements PipeTransform {
  transform(value: string | Date): string {
    if (!value) return '';

    const date = new Date(value);
    const now = new Date();
    const seconds = Math.floor((now.getTime() - date.getTime()) / 1000);

    if (seconds < 60) return 'À l\'instant';
    if (seconds < 3600) return `Il y a ${Math.floor(seconds / 60)} minute(s)`;
    if (seconds < 86400) return `Il y a ${Math.floor(seconds / 3600)} heure(s)`;
    if (seconds < 604800) return `Il y a ${Math.floor(seconds / 86400)} jour(s)`;
    if (seconds < 2592000) return `Il y a ${Math.floor(seconds / 604800)} semaine(s)`;
    if (seconds < 31536000) return `Il y a ${Math.floor(seconds / 2592000)} mois`;

    return `Il y a ${Math.floor(seconds / 31536000)} an(s)`;
  }
}
