import { Routes } from '@angular/router';
import { JobsListComponent } from './home/jobs-list/jobs-list.component';
import { FavoritesListComponent } from './home/favorites/favorites-list/favorites-list.component';
import { HomePageComponent } from './home/home-page.component';
import { JobPageComponent } from './home/job-page/job-page.component';

export const routes: Routes = [
  {
    path: '',
    component: HomePageComponent,
    children: [
      {
        path: '',
        redirectTo: 'jobs',
        pathMatch: 'full'
      },
      {
        path: 'jobs',
        component: JobsListComponent,
        data: { label: 'Job' }
      },
      {
        path: 'favorites',
        component: FavoritesListComponent,
        data: { label: 'Favorites' }
      },
      {
      path: 'jobs/:id',
      component: JobPageComponent
      }
    ]
  }
];
