import { Injectable, Inject, PLATFORM_ID } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';
import { BehaviorSubject, Observable } from 'rxjs';
import { Router } from '@angular/router';

export interface User {
  id: number;
  email: string;
  name: string;
  role: UserRole;
  avatar?: string;
}

export enum UserRole {
  ADMIN = 'admin',
  CHEF = 'chef', 
  USER = 'user',
  GUEST = 'guest'
}

export interface LoginCredentials {
  email: string;
  password: string;
}

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  private currentUserSubject = new BehaviorSubject<User | null>(null);
  private isAuthenticatedSubject = new BehaviorSubject<boolean>(false);
  
  public currentUser$ = this.currentUserSubject.asObservable();
  public isAuthenticated$ = this.isAuthenticatedSubject.asObservable();

  // Base de datos simulada de usuarios
  private users: User[] = [
    {
      id: 1,
      email: 'admin@recetas.com',
      name: 'Administrador',
      role: UserRole.ADMIN,
      avatar: 'https://i.imgur.com/admin.jpg'
    },
    {
      id: 2,
      email: 'chef@recetas.com',
      name: 'Chef Principal',
      role: UserRole.CHEF,
      avatar: 'https://i.imgur.com/chef.jpg'
    },
    {
      id: 3,
      email: 'usuario@recetas.com',
      name: 'Usuario Normal',
      role: UserRole.USER,
      avatar: 'https://i.imgur.com/user.jpg'
    },
    {
      id: 4,
      email: 'maria@recetas.com',
      name: 'María González',
      role: UserRole.USER,
      avatar: 'https://i.imgur.com/maria.jpg'
    }
  ];

  // Credenciales válidas (en una app real esto estaría en el backend)
  private validCredentials: { [email: string]: string } = {
    'admin@recetas.com': 'admin123',
    'chef@recetas.com': 'chef123',
    'usuario@recetas.com': 'user123',
    'maria@recetas.com': 'maria123'
  };

  constructor(
    @Inject(PLATFORM_ID) private platformId: Object,
    private router: Router
  ) {
    this.loadUserFromStorage();
  }

  login(credentials: LoginCredentials): Observable<{ success: boolean; message: string; user?: User }> {
    return new Observable(observer => {
      // Simular delay de red
      setTimeout(() => {
        const { email, password } = credentials;
        
        // Verificar credenciales
        if (this.validCredentials[email] === password) {
          const user = this.users.find(u => u.email === email);
          if (user) {
            this.setCurrentUser(user);
            observer.next({
              success: true,
              message: `¡Bienvenido ${user.name}!`,
              user
            });
          } else {
            observer.next({
              success: false,
              message: 'Usuario no encontrado'
            });
          }
        } else {
          observer.next({
            success: false,
            message: 'Credenciales inválidas'
          });
        }
        observer.complete();
      }, 1000); // Simular 1 segundo de delay
    });
  }

  logout(): void {
    this.currentUserSubject.next(null);
    this.isAuthenticatedSubject.next(false);
    this.removeUserFromStorage();
    this.router.navigate(['/login']);
  }

  getCurrentUser(): User | null {
    return this.currentUserSubject.value;
  }

  hasRole(requiredRole: UserRole): boolean {
    const user = this.getCurrentUser();
    if (!user) return false;

    // Jerarquía de roles: ADMIN > CHEF > USER > GUEST
    const roleHierarchy = {
      [UserRole.GUEST]: 0,
      [UserRole.USER]: 1,
      [UserRole.CHEF]: 2,
      [UserRole.ADMIN]: 3
    };

    return roleHierarchy[user.role] >= roleHierarchy[requiredRole];
  }

  canAccess(resource: string): boolean {
    const user = this.getCurrentUser();
    if (!user) return false;

    switch (resource) {
      case 'admin-panel':
        return this.hasRole(UserRole.ADMIN);
      case 'create-recipe':
        return this.hasRole(UserRole.CHEF);
      case 'edit-recipe':
        return this.hasRole(UserRole.CHEF);
      case 'manage-users':
        return this.hasRole(UserRole.ADMIN);
      case 'view-recipes':
        return this.hasRole(UserRole.USER);
      case 'shopping-cart':
        return this.hasRole(UserRole.USER);
      default:
        return true;
    }
  }
//Actualiza el estado de autenticación.
  private setCurrentUser(user: User): void {
    this.currentUserSubject.next(user);
    this.isAuthenticatedSubject.next(true);
    this.saveUserToStorage(user);
  }
//Guarda el usuario y un "token" simulado en localStorage. Este token no es JWT, es solo base64 de un objeto
  private saveUserToStorage(user: User): void {
    if (isPlatformBrowser(this.platformId)) {
      localStorage.setItem('currentUser', JSON.stringify(user));
      localStorage.setItem('authToken', this.generateToken(user));
    }
  }
//Carga el usuario desde localStorage si el token es válido (menos de 24h y datos coinciden).
  private loadUserFromStorage(): void {
    if (isPlatformBrowser(this.platformId)) {
      const savedUser = localStorage.getItem('currentUser');
      const token = localStorage.getItem('authToken');
      
      if (savedUser && token) {
        try {
          const user = JSON.parse(savedUser);
          if (this.validateToken(token, user)) {
            this.setCurrentUser(user);
          } else {
            this.removeUserFromStorage();
          }
        } catch (error) {
          this.removeUserFromStorage();
        }
      }
    }
  }
//Elimina currentUser y authToken del almacenamiento local.
  private removeUserFromStorage(): void {
    if (isPlatformBrowser(this.platformId)) {
      localStorage.removeItem('currentUser');
      localStorage.removeItem('authToken');
    }
  }

  private generateToken(user: User): string {
    // Token simple para demo (en producción usar JWT)
    const payload = {
      userId: user.id,
      role: user.role,
      timestamp: Date.now()
    };
    return btoa(JSON.stringify(payload));
  }

  private validateToken(token: string, user: User): boolean {
    try {
      const payload = JSON.parse(atob(token));
      // Validar que el token no sea muy viejo (24 horas)
      const isValid = payload.userId === user.id && 
                     payload.role === user.role &&
                     (Date.now() - payload.timestamp) < 24 * 60 * 60 * 1000;
      return isValid;
    } catch {
      return false;
    }
  }

  // Método para obtener usuarios demo (solo para mostrar credenciales)
  getDemoUsers(): { email: string; password: string; role: string; name: string }[] {
    return [
      { email: 'admin@recetas.com', password: 'admin123', role: 'Administrador', name: 'Administrador' },
      { email: 'chef@recetas.com', password: 'chef123', role: 'Chef', name: 'Chef Principal' },
      { email: 'usuario@recetas.com', password: 'user123', role: 'Usuario', name: 'Usuario Normal' },
      { email: 'maria@recetas.com', password: 'maria123', role: 'Usuario', name: 'María González' }
    ];
  }
}
