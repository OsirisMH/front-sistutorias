import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { ActividadesRoutingModule } from './actividades-routing.module';
import { PendientesPageComponent } from './pages/pendientes-page/pendientes-page.component';

@NgModule({
  declarations: [
    PendientesPageComponent
  ],
  imports: [
    CommonModule,
    ActividadesRoutingModule
  ]
})
export class ActividadesModule { }
