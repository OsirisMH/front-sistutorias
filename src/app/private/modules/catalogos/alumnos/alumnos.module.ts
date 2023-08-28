import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { AlumnosRoutingModule } from './alumnos-routing.module';
import { ListadoPageComponent } from './pages/listado-page/listado-page.component';
import { SharedModule } from 'src/app/shared/shared.module';


@NgModule({
  declarations: [
    ListadoPageComponent
  ],
  imports: [
    CommonModule,
    AlumnosRoutingModule,
    SharedModule,
  ]
})
export class AlumnosModule { }
