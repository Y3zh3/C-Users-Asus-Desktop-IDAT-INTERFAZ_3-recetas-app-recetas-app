import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { AuthService, UserRole } from '../../services/auth.service';

@Component({
  selector: 'app-unauthorized',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './unauthorized.component.html',
  styleUrl: './unauthorized.component.css'
})
export class UnauthorizedComponent {
  
  constructor(private authService: AuthService) {}

  getCurrentUserRole(): UserRole | null {
    const user = this.authService.getCurrentUser();
    return user ? user.role : null;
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
}
