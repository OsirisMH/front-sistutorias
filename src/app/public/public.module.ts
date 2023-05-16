import { NgModule, CUSTOM_ELEMENTS_SCHEMA } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatToolbarModule } from '@angular/material/toolbar'
import { MatTabsModule } from '@angular/material/tabs'
import { MatIconModule } from '@angular/material/icon'
import { MatButtonModule } from '@angular/material/button'

import { PublicRoutingModule } from './public-routing.module';
import { PublicLayoutComponent } from './layout/public-layout/public-layout.component';
import { HomePageComponent } from './page/home-page/home-page.component';


@NgModule({
  declarations: [
    PublicLayoutComponent,
    HomePageComponent
  ],
  imports: [
    CommonModule,
    PublicRoutingModule,
    MatToolbarModule,
    MatTabsModule,
    MatIconModule,
    MatButtonModule,
  ],
  schemas: [ CUSTOM_ELEMENTS_SCHEMA ],
})
export class PublicModule { }
