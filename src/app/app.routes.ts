import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: '',
    loadComponent: () =>
      import('./components/setup/setup.component').then(m => m.SetupComponent),
  },
  {
    path: 'reveal',
    loadComponent: () =>
      import('./components/player-reveal/player-reveal.component').then(m => m.PlayerRevealComponent),
  },
  {
    path: 'game',
    loadComponent: () =>
      import('./components/game-active/game-active.component').then(m => m.GameActiveComponent),
  },
  { path: '**', redirectTo: '' },
];
