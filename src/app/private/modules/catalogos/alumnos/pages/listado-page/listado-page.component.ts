import { Component, inject } from '@angular/core';
import { Router } from '@angular/router';
import { TableHeader } from 'src/app/shared/components/listado/listado.component';

@Component({
  templateUrl: './listado-page.component.html',
  styleUrls: ['./listado-page.component.scss']
})
export class ListadoPageComponent {
  private router = inject(Router);

  public cabeceros: TableHeader[] = [
    {
      key: 'username',
      label: 'Username',
    },
  ];
  public usuarios: any = { count: 0, rows: [] };
}
