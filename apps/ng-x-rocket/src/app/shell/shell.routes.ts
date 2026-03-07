import { Routes } from '@angular/router';
import { marker } from '@biesbjerg/ngx-translate-extract-marker';

import { AuthenticationGuard } from '../auth/authentication.guard';
import { ShellComponent } from './shell.component';
import { HomeComponent } from '../home/home.component';

export const SHELL_ROUTES: Routes = [
  {
    path: '',
    component: ShellComponent,
    canActivate: [AuthenticationGuard],
    children: [
      { path: '', pathMatch: 'full', redirectTo: 'home' },
      { path: 'home', component: HomeComponent, data: { title: marker('Home') } },
    ],
  },
];
