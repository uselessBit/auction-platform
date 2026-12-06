import { Routes } from '@angular/router';

export const profileRoutes: Routes = [
  {
    path: '',
    redirectTo: 'data',
    pathMatch: 'full',
  },
  {
    path: 'data',
    loadComponent: () =>
      import('./pages/profile-data/profile-data.component').then((m) => m.ProfileDataComponent),
  },
  {
    path: 'favorites',
    loadComponent: () =>
      import('./pages/profile-favorites/profile-favorites.component').then(
        (m) => m.ProfileFavoritesComponent,
      ),
  },
  {
    path: 'bids',
    loadComponent: () =>
      import('./pages/profile-bids/profile-bids.component').then((m) => m.ProfileBidsComponent),
  },
];
