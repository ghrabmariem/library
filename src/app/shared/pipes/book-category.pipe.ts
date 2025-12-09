import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'bookCategory',
  standalone: true
})
export class BookCategoryPipe implements PipeTransform {
  transform(categoryId: string): string {
    const categories: Record<string, string> = {
      'fiction': '📖 Fiction',
      'non-fiction': '📚 Non-Fiction',
      'science': '🔬 Science',
      'history': '🏛️ Histoire',
      'fantasy': '🐉 Fantasy',
      'mystery': '🔍 Mystère'
    };
    return categories[categoryId] || categoryId;
  }
}