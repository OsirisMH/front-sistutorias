import { Component } from '@angular/core';
import {ThemePalette} from '@angular/material/core';

@Component({
  templateUrl: './public-layout.component.html',
  styleUrls: ['./public-layout.component.scss']
})
export class PublicLayoutComponent {
  links = ['Inicio', '¿Necesitas asesorías?', '¿Quieres ser asesor?', '¿Quiénes somos?'];
  activeLink = this.links[0];
  background: ThemePalette = undefined;

  toggleBackground() {
    this.background = this.background ? undefined : 'primary';
  }
}
