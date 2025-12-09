export type ReadingStatus = 'to-read' | 'reading' | 'completed' | 'abandoned';

export interface Reading {
  id: string;
  bookId: string;
  userId: string;
  status: ReadingStatus;
  currentPage: number;
  startDate?: Date | string;
  finishDate?: Date | string;
  progress: number;
  notes: string;
  createdAt: Date | string;
  updatedAt: Date | string;
}