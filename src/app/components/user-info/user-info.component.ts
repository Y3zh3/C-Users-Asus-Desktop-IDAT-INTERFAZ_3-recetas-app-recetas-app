import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { AuthService, User, UserRole } from '../../services/auth.service';
import { Observable } from 'rxjs';

@Component({
  selector: 'app-user-info',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './user-info.component.html',
  styleUrl: './user-info.component.css'
})
export class UserInfoComponent implements OnInit {
  currentUser$: Observable<User | null>;
  isAuthenticated$: Observable<boolean>;
  
  constructor(private authService: AuthService) {
    this.currentUser$ = this.authService.currentUser$;
    this.isAuthenticated$ = this.authService.isAuthenticated$;
  }

  ngOnInit(): void {}

  logout(): void {
    this.authService.logout();
  }

  getRoleDisplayName(role: UserRole): string {
    switch (role) {
      case UserRole.ADMIN:
        return 'Administrador';
      case UserRole.CHEF:
        return 'Chef';
      case UserRole.USER:
        return 'Usuario';
      default:
        return 'Invitado';
    }
  }

  getRoleBadgeClass(role: UserRole): string {
    switch (role) {
      case UserRole.ADMIN:
        return 'badge bg-danger';
      case UserRole.CHEF:
        return 'badge bg-warning';
      case UserRole.USER:
        return 'badge bg-primary';
      default:
        return 'badge bg-secondary';
    }
  }

  canAccess(resource: string): boolean {
    return this.authService.canAccess(resource);
  }
}
