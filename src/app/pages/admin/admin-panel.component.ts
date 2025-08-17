import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { AuthService, User, UserRole } from '../../services/auth.service';

@Component({
  selector: 'app-admin-panel',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './admin-panel.component.html',
  styleUrl: './admin-panel.component.css'
})
export class AdminPanelComponent implements OnInit {
  currentUser: User | null = null;
  
  // Estadísticas simuladas
  stats = {
    totalUsers: 1247,
    totalRecipes: 856,
    totalOrders: 392,
    revenue: 15420
  };

  // Actividad reciente simulada
  recentActivity = [
    { 
      type: 'user_register', 
      message: 'Nuevo usuario registrado: María García', 
      time: '5 min ago',
      icon: '👤'
    },
    { 
      type: 'recipe_created', 
      message: 'Nueva receta agregada: "Paella Valenciana"', 
      time: '15 min ago',
      icon: '🍽️'
    },
    { 
      type: 'order_completed', 
      message: 'Pedido #1234 completado por S/.89.99', 
      time: '1 hour ago',
      icon: '✅'
    },
    { 
      type: 'user_login', 
      message: 'Login de administrador: admin@recetas.com', 
      time: '2 hours ago',
      icon: '🔐'
    }
  ];

  constructor(private authService: AuthService) {}

  ngOnInit(): void {
    this.currentUser = this.authService.getCurrentUser();
  }

  hasAdminAccess(): boolean {
    return this.authService.hasRole(UserRole.ADMIN);
  }

  refreshStats(): void {
    // Simular actualización de estadísticas
    this.stats = {
      totalUsers: this.stats.totalUsers + Math.floor(Math.random() * 10),
      totalRecipes: this.stats.totalRecipes + Math.floor(Math.random() * 5),
      totalOrders: this.stats.totalOrders + Math.floor(Math.random() * 3),
      revenue: this.stats.revenue + Math.floor(Math.random() * 1000)
    };
  }
}
