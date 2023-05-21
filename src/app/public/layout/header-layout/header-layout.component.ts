import { Component } from '@angular/core';

interface Link {
  label: string;
  path: string;
};

@Component({
  selector: 'app-header-layout',
  templateUrl: './header-layout.component.html',
})
export class HeaderLayoutComponent {
  public links: Link[] = [
    { label: 'Inicio', path: '/inicio' },
    { label: '¿Necesitas asesorías?', path: '/necesitas-asesorias' },
    { label: '¿Quieres ser asesor?', path: '/quieres-ser-asesor' },
    { label: '¿Quiénes somos?', path: '/quienes-somos' },
  ];
  public activeLink = this.links[0];
}
