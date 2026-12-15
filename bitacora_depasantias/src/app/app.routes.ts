import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: '',
    pathMatch: 'full',
    redirectTo: 'dashboard',
  },
  {
    path: 'dashboard',
    title: 'Panel Principal · Bitácora FCT',
    loadComponent: () =>
      import('./features/dashboard/dashboard.component').then(
        (m) => m.DashboardComponent
      ),
  },
  {
    path: 'bitacora',
    title: 'Bitácora Diaria · Bitácora FCT',
    loadComponent: () =>
      import('./features/bitacora-diaria/bitacora-diaria.component').then(
        (m) => m.BitacoraDiariaComponent
      ),
  },
  {
    path: 'validacion',
    title: 'Validación Tutor · Bitácora FCT',
    loadComponent: () =>
      import('./features/validacion-tutor/validacion-tutor.component').then(
        (m) => m.ValidacionTutorComponent
      ),
  },
  {
    path: 'informe',
    title: 'Informe Final · Bitácora FCT',
    loadComponent: () =>
      import('./features/informe-final/informe-final.component').then(
        (m) => m.InformeFinalComponent
      ),
  },
  {
    path: '**',
    redirectTo: 'dashboard',
  },
];
