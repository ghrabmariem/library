import { Injectable, signal } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class LoadingService {
  isLoading = signal(false);
  loadingMessage = signal('');

  setLoading(loading: boolean, message: string = ''): void {
    this.isLoading.set(loading);
    this.loadingMessage.set(message);
  }

  show(message: string = 'Chargement en cours...'): void {
    this.setLoading(true, message);
  }

  hide(): void {
    this.setLoading(false, '');
  }
}
