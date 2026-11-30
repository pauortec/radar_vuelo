import type { Routes } from '@angular/router';

import { TabsPage } from './tabs.page';

export const routes: Routes = [
  {
    path: 'tabs',
    component: TabsPage,
    children: [
      {
        path: 'radar',
        loadComponent: () => import('../radar/radar.page').then((m) => m.RadarPage),
      },
      {
        path: 'aerolineas',
        loadComponent: () => import('../aerolineas/aerolineas.page').then((m) => m.AerolineasPage),
      },
      {
        path: 'estadisticas',
        loadComponent: () => import('../estadisticas/estadisticas.page').then((m) => m.EstadisticasPage),
      },
      {
        path: '',
        redirectTo: '/tabs/radar',
        pathMatch: 'full',
      },
    ],
  },
  {
    path: '',
    redirectTo: '/tabs/radar',
    pathMatch: 'full',
  },
];
