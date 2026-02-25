import { Routes } from '@angular/router';
import { Services } from './services/services';
import { Home } from './home/home';

export const routes: Routes = [
  { path: '', component: Home },        // default page
  { path: 'services', component: Services },
  { path: '**', redirectTo: '' }
];


