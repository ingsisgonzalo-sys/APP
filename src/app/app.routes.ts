import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: '',
    redirectTo: 'login',
    pathMatch: 'full',
  },
  {
    path: 'login',
    loadComponent: () => import('./paginas/login/login.page').then(m => m.LoginPage)
  },
  {
    path: 'dashboard', // <--- Importante: Ruta directa sin subcarpetas en la URL
    loadComponent: () => import('./paginas/dashboard/dashboard.page').then(m => m.DashboardPage)
  },
];
