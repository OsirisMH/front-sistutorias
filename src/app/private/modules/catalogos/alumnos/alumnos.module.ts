import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatDatepickerModule } from '@angular/material/datepicker';
import { MatSlideToggleModule } from '@angular/material/slide-toggle';
import { MatDividerModule } from '@angular/material/divider';
import { MatListModule } from '@angular/material/list';


import { AlumnosRoutingModule } from './alumnos-routing.module';
import { SharedModule } from 'src/app/shared/shared.module';

import { ListadoPageComponent } from './pages/listado-page/listado-page.component';
import { FormPageComponent } from './pages/form-page/form-page.component';
import { MatNativeDateModule } from '@angular/material/core';


@NgModule({
  declarations: [
    ListadoPageComponent,
    FormPageComponent
  ],
  imports: [
    CommonModule,
    AlumnosRoutingModule,
    SharedModule,
    MatDatepickerModule,
    MatNativeDateModule,
    MatSlideToggleModule,
    MatDividerModule,
    MatListModule,
  ],
  providers: [
    MatDatepickerModule,
  ]
})
export class AlumnosModule { }
