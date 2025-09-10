import { Routes } from '@angular/router';
import { MapComponent } from '../app/features/map/map.component/map.component';

// Application routes configuration.
export const appRoutes: Routes = [
  { path: '', component: MapComponent }, // home
  { path: '**', redirectTo: '' } // fallback
];
