export interface Book {
  id: string;
  title: string;
  authors: string[];
  isbn: string;
  publishedDate: Date | string;
  pageCount: number;
  description: string;
  coverImage: string;
  categoryId: string;
  language: string;
  publisher: string;
  averageRating: number;
  ratingsCount: number;
  createdAt: Date | string;
  updatedAt: Date | string;
}