import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { ListadoPageComponent } from './pages/listado-page/listado-page.component';
import { FormPageComponent } from './pages/form-page/form-page.component';

const routes: Routes = [
  {
    path: '',
    component: ListadoPageComponent,
  },
  {
    path: 'formulario',
    component: FormPageComponent,
  },
  // {
  //   path: 'formulario/:id',
  //   component: FormPageComponent,
  // },
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class AlumnosRoutingModule { }
