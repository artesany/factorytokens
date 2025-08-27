import { Routes } from '@angular/router';
import { Home } from './pages/home/home';
import { EthPage } from './pages/eth/eth';

import { Sol } from './pagos/sol/sol';


export const routes: Routes = [
  { path: '', component: Home },
  { path: 'eth-pagos', component: EthPage },
  
 
  {path: 'sol', component: Sol},
   
  { path: 'about', loadComponent: () => import('./pages/about/about').then(m => m.About) },

  { path: 'whitepaper', loadComponent: () => import('./pages/whitepaper/whitepaper').then(m => m.Whitepaper) },

  { path: 'nuevos', loadComponent: () => import('./pages/nuevos/nuevos').then(m => m.Nuevos) },
  { path: '**', redirectTo: '' }
];
