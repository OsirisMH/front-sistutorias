import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { CatalogosRoutingModule } from './catalogos-routing.module';
import { UsuariosPageComponent } from './pages/usuarios-page/usuarios-page.component';
import { AsesoresPageComponent } from './pages/asesores-page/asesores-page.component';
import { MaestrosPageComponent } from './pages/maestros-page/maestros-page.component';
import { MateriasPageComponent } from './pages/materias-page/materias-page.component';
import { AlumnosPageComponent } from './pages/alumnos-page/alumnos-page.component';


@NgModule({
  declarations: [
    UsuariosPageComponent,
    AsesoresPageComponent,
    MaestrosPageComponent,
    MateriasPageComponent,
    AlumnosPageComponent
  ],
  imports: [
    CommonModule,
    CatalogosRoutingModule
  ]
})
export class CatalogosModule { }
