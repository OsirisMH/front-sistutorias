import { Component } from '@angular/core';
import { ThemePalette } from '@angular/material/core';

@Component({
  selector: 'app-header-layout',
  templateUrl: './header-layout.component.html',
})
export class HeaderLayoutComponent {
  public links = ['Inicio', '¿Necesitas asesorías?', '¿Quieres ser asesor?', '¿Quiénes somos?'];
  public activeLink = this.links[0];
}
