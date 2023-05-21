import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';

import { PublicLayoutComponent } from './layout/public-layout/public-layout.component';

import { HomePageComponent } from './page/home-page/home-page.component';
import { NecesitasAsesoriasComponent } from './page/necesitas-asesorias/necesitas-asesorias.component';
import { QuienesSomosComponent } from './page/quienes-somos/quienes-somos.component';
import { QuieresSerAsesorComponent } from './page/quieres-ser-asesor/quieres-ser-asesor.component';

const routes: Routes = [
  {
    path: '',
    component: PublicLayoutComponent,
    children: [
      { path: 'inicio', component: HomePageComponent },
      { path: 'necesitas-asesorias', component: NecesitasAsesoriasComponent },
      { path: 'quieres-ser-asesor', component: QuieresSerAsesorComponent },
      { path: 'quienes-somos', component: QuienesSomosComponent },
      { path: '**', redirectTo: 'inicio' }
    ],
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class PublicRoutingModule { }
