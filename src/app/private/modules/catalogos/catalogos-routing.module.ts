import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';

import { UsuariosModule } from './usuarios/usuarios.module';
import { AlumnosModule } from './alumnos/alumnos.module';

const routes: Routes = [
  {
    path: 'usuarios',
    loadChildren: () => UsuariosModule,
  },
  {
    path: 'alumnos',
    loadChildren: () => AlumnosModule,
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class CatalogosRoutingModule { }
