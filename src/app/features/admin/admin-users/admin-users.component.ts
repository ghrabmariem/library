import { Component, OnInit, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { HttpClient } from '@angular/common/http';

@Component({
  selector: 'app-admin-users',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './admin-users.component.html',
  styleUrl: './admin-users.component.css'
})
export class AdminUsersComponent implements OnInit {
  users = signal<any[]>([]);
  loading = signal(true);

  constructor(private http: HttpClient) {}

  ngOnInit(): void {
    this.loadUsers();
  }

  private loadUsers(): void {
    this.http.get<any[]>('http://localhost:3000/users').subscribe({
      next: (users) => {
        this.users.set(users);
        this.loading.set(false);
      }
    });
  }

  toggleAdmin(user: any): void {
    const newUser = { ...user, role: user.role === 'admin' ? 'user' : 'admin' };
    this.http.patch(`http://localhost:3000/users/${user.id}`, newUser).subscribe({
      next: () => {
        this.loadUsers();
      }
    });
  }

  deleteUser(id: string): void {
    if (!confirm('Delete this user?')) return;
    this.http.delete(`http://localhost:3000/users/${id}`).subscribe({
      next: () => {
        this.loadUsers();
      }
    });
  }
}
