import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { UsuariosPageComponent } from './pages/usuarios-page/usuarios-page.component';
import { AsesoresPageComponent } from './pages/asesores-page/asesores-page.component';
import { MaestrosPageComponent } from './pages/maestros-page/maestros-page.component';
import { AlumnosPageComponent } from './pages/alumnos-page/alumnos-page.component';
import { MateriasPageComponent } from './pages/materias-page/materias-page.component';

const routes: Routes = [
  {
    path: 'usuarios',
    component: UsuariosPageComponent,
  },
  {
    path: 'asesores',
    component: AsesoresPageComponent,
  },
  {
    path: 'maestros',
    component: MaestrosPageComponent,
  },
  {
    path: 'alumnos',
    component: AlumnosPageComponent,
  },
  {
    path: 'materias',
    component: MateriasPageComponent,
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class CatalogosRoutingModule { }
