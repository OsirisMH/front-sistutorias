import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { MatToolbarModule } from '@angular/material/toolbar';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';

import { PrivateRoutingModule } from './private-routing.module';
import { SharedModule } from '../shared/shared.module';

import { PrivateLayoutComponent } from './layout/private-layout/private-layout.component';
import { InicioComponent } from './page/inicio/inicio.component';

@NgModule({
  declarations: [
    PrivateLayoutComponent,
    InicioComponent
  ],
  imports: [
    CommonModule,
    PrivateRoutingModule,
    MatButtonModule,
    MatIconModule,
    MatToolbarModule,
    SharedModule,
  ]
})
export class PrivateModule { }
