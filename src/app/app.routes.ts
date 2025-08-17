// src/app/app.routes.server.ts

import { Routes } from '@angular/router';

// Componentes de páginas
import { HomeComponent } from './pages/home/home.component';
import { GalleryComponent } from './pages/gallery/gallery.component';
import { LoginComponent } from './pages/login/login.component';
import { TablesComponent } from './pages/tables/tables.component';


// Componentes compartidos
import { NotFoundComponent } from './shared/components/not-found/not-found.component';

// Componentes funcionales
import { UserProfileComponent } from './user-profile/user-profile.component';

// Componentes del carrito de compras
import { ShoppingCartComponent } from './components/shopping-cart/shopping-cart.component';
import { ProductListComponent } from './components/product-list/product-list.component';

// Componentes de autenticación
import { UnauthorizedComponent } from './pages/unauthorized/unauthorized.component';
import { AdminPanelComponent } from './pages/admin/admin-panel.component';
import { MyAccountComponent } from './pages/my-account/my-account.component';

// Guards
import { AuthGuard, RoleGuard } from './guards/auth.guard';
import { UserRole } from './services/auth.service';

// Rutas principales (puedes compartirlas entre cliente y servidor)
export const routes: Routes = [
  { path: '', component: HomeComponent },
  { path: 'recetas', component: GalleryComponent },
  {
    path: 'tables',
    component: TablesComponent,
    canActivate: [AuthGuard, RoleGuard],
    data: { role: UserRole.CHEF, resource: 'create-recipe' }
  },
  {
    path: 'productos',
    component: ProductListComponent
  },
  {
    path: 'carrito',
    component: ShoppingCartComponent,
    canActivate: [AuthGuard],
    data: { resource: 'shopping-cart' }
  },
  {
    path: 'admin',
    component: AdminPanelComponent,
    canActivate: [AuthGuard, RoleGuard],
    data: { role: UserRole.ADMIN, resource: 'admin-panel' }
  },
  {
    path: 'mi-cuenta',
    component: MyAccountComponent,
    canActivate: [AuthGuard]
  },

  { path: 'login', component: LoginComponent },
  { path: 'unauthorized', component: UnauthorizedComponent },
  { path: 'perfil', component: UserProfileComponent },
  { path: '**', component: NotFoundComponent }
];

// Exportar las rutas del lado del servidor
export const serverRoutes: Routes = [...routes];
