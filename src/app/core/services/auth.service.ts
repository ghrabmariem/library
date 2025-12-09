import { Injectable, signal } from '@angular/core';
import { Router } from '@angular/router';
import { User } from '../../shared/models/user.model';

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  currentUser = signal<User | null>(null);
  isLoggedIn = signal(false);

  constructor(private router: Router) {
    this.loadUserFromStorage();
  }

  private loadUserFromStorage(): void {
    const userJson = localStorage.getItem('currentUser');
    if (userJson) {
      const user = JSON.parse(userJson);
      this.currentUser.set(user);
      this.isLoggedIn.set(true);
    }
  }

  login(email: string, password: string): boolean {
    // Simulation simple
    if (email === 'user@library.com' && password === 'user123') {
      const user: User = {
        id: 'user_1',
        email: 'user@library.com',
        name: 'Utilisateur Test',
        role: 'user',
        joinDate: new Date().toISOString()
      };
      this.setCurrentUser(user);
      return true;
    } else if (email === 'admin@library.com' && password === 'admin123') {
      const user: User = {
        id: 'admin_1',
        email: 'admin@library.com',
        name: 'Admin',
        role: 'admin',
        joinDate: new Date().toISOString()
      };
      this.setCurrentUser(user);
      return true;
    }
    return false;
  }

  private setCurrentUser(user: User): void {
    this.currentUser.set(user);
    this.isLoggedIn.set(true);
    localStorage.setItem('currentUser', JSON.stringify(user));
  }

  logout(): void {
    this.currentUser.set(null);
    this.isLoggedIn.set(false);
    localStorage.removeItem('currentUser');
    this.router.navigate(['/login']);
  }

  isAdmin(): boolean {
    return this.currentUser()?.role === 'admin';
  }
}