import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';

import { estaAutenticadoGuard, noEstaAutenticadoGuard } from './auth/guards';

const routes: Routes = [
  {
    path: 'auth',
    canActivate: [ noEstaAutenticadoGuard ],
    loadChildren: () => import('./auth/auth.module').then(m => m.AuthModule)
  },
  {
    path: 'admon',
    canActivate: [ estaAutenticadoGuard ],
    loadChildren: () => import('./private/private.module').then(m => m.PrivateModule)
  },
  {
    path: '',
    loadChildren: () => import('./public/public.module').then(m => m.PublicModule)
  },
  {
    path: '**',
    redirectTo: 'inicio'
  }
];

@NgModule({
  imports: [RouterModule.forRoot(routes, { useHash: true })],
  exports: [RouterModule]
})
export class AppRoutingModule { }
