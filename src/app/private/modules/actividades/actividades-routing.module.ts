import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { AsesoriasPageComponent } from './pages/asesorias-page/asesorias-page.component';
import { PendientesPageComponent } from './pages/pendientes-page/pendientes-page.component';

const routes: Routes = [
  {
    path: 'asesorias',
    component: AsesoriasPageComponent,
  },
  {
    path: 'pendientes',
    component: PendientesPageComponent,
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class ActividadesRoutingModule { }
