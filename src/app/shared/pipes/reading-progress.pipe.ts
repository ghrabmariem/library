import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'readingProgress',
  standalone: true
})
export class ReadingProgressPipe implements PipeTransform {
  transform(currentPage: number, totalPages: number): string {
    if (!totalPages || totalPages <= 0) return '0%';
    const percentage = Math.round((currentPage / totalPages) * 100);
    return `${Math.min(percentage, 100)}%`;
  }
}
