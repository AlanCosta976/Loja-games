import { Routes } from '@angular/router';
import { Produtos } from './produtos/produtos';
import { Login } from './login/login';

export const routes: Routes = [
  { path: '', redirectTo: 'produtos', pathMatch: 'full' },
  { path: 'produtos', component: Produtos },
  { path: 'login', component: Login },
];
