import { Component, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterOutlet, RouterLink, Router } from '@angular/router';
import { AuthService } from './core/services/auth.service';
import { LoadingService } from './core/services/loading.service';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, RouterOutlet, RouterLink],
  templateUrl: './app.component.html',
  styleUrl: './app.component.scss'
})
export class AppComponent {
  title = 'Library Management';
  darkMode = signal(false);
  mobileMenuOpen = signal(false);

  constructor(
    public authService: AuthService,
    public loadingService: LoadingService,
    private router: Router
  ) {
    this.initDarkMode();
  }

  private initDarkMode(): void {
    const isDark = localStorage.getItem('darkMode') === 'true';
    this.darkMode.set(isDark);
    this.applyDarkMode(isDark);
  }

  toggleDarkMode(): void {
    const newValue = !this.darkMode();
    this.darkMode.set(newValue);
    localStorage.setItem('darkMode', newValue.toString());
    this.applyDarkMode(newValue);
  }

  private applyDarkMode(isDark: boolean): void {
    const html = document.documentElement;
    if (isDark) {
      html.classList.add('dark');
    } else {
      html.classList.remove('dark');
    }
  }

  toggleMobileMenu(): void {
    this.mobileMenuOpen.set(!this.mobileMenuOpen());
  }

  closeMobileMenu(): void {
    this.mobileMenuOpen.set(false);
  }

  logout(): void {
    this.authService.logout();
    this.router.navigate(['/login']);
  }
}
