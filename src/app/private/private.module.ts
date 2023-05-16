import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { PrivateRoutingModule } from './private-routing.module';
import { PrivateLayoutComponent } from './layout/private-layout/private-layout.component';
import { InicioComponent } from './page/inicio/inicio.component';


@NgModule({
  declarations: [
    PrivateLayoutComponent,
    InicioComponent
  ],
  imports: [
    CommonModule,
    PrivateRoutingModule
  ]
})
export class PrivateModule { }
