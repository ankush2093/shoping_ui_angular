import { Routes } from '@angular/router';
import { Services } from './pages/services/services';
import { Home } from './pages/home/home';

export const routes: Routes = [
  { path: '', component: Home },        // default page
  { path: 'services', component: Services },
  { path: '**', redirectTo: '' }
];


