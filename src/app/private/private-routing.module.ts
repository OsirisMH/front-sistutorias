import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { PrivateLayoutComponent } from './layout/private-layout/private-layout.component';
import { InicioComponent } from './page/inicio/inicio.component';

const routes: Routes = [
  {
    path: '',
    component: PrivateLayoutComponent,
    children: [
      { path: 'inicio', component: InicioComponent },
      // { path: 'dashboard', component: HomePageComponent },
      // { path: 'catalogos', component: HomePageComponent },
      // { path: '**', redirectTo: 'inicio' }
    ],
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class PrivateRoutingModule { }
