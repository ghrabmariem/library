import { Pipe, PipeTransform } from '@angular/core';
import { ReadingStatus } from '../models/reading.model';

@Pipe({
  name: 'readingStatus',
  standalone: true
})
export class ReadingStatusPipe implements PipeTransform {
  transform(status: ReadingStatus): string {
    const statusMap: Record<ReadingStatus, string> = {
      'to-read': '📚 À lire',
      'reading': '📖 En cours',
      'completed': '✅ Terminé',
      'abandoned': '❌ Abandonné'
    };
    return statusMap[status] || status;
  }
}