import { Routes } from '@angular/router';

export const APP_ROUTES: Routes = [
  { path: '', pathMatch: 'full', redirectTo: 'home' },
  {
    path: '',
    loadChildren: () => import('./auth/auth.routes').then((m) => m.AUTH_ROUTES),
  },
  {
    path: '',
    loadChildren: () => import('./shell/shell.routes').then((m) => m.SHELL_ROUTES),
  },

  // Fallback when no prior route is matched
  { path: '**', redirectTo: 'home' },
];
