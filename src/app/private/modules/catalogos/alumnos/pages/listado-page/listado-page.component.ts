import { Component, OnInit, TemplateRef, ViewChild, inject } from '@angular/core';
import { Router } from '@angular/router';
import { TableHeader } from 'src/app/shared/components/listado/listado.component';
import { ListadoAlumnos } from '../../interface/listado-alumnos-response.interface';
import { EstatusComponent } from 'src/app/shared/components/estatus/estatus.component';
import { PageEvent } from '@angular/material/paginator';
import { AlumnosService } from '../../../usuarios/service/alumnos.service';
import { SnackBarService } from 'src/app/shared/services/snack-bar.service';

@Component({
  templateUrl: './listado-page.component.html',
  styleUrls: ['./listado-page.component.scss']
})
export class ListadoPageComponent implements OnInit {
  @ViewChild('estatusTemplate', { static: true }) estatusTemplate!: TemplateRef<EstatusComponent>;

  private alumnosService = inject(AlumnosService);
  private router = inject(Router);
  private snackBar = inject(SnackBarService);

  public alumnos: ListadoAlumnos = { count: 0, rows: [] };
  public cabeceros: TableHeader[] = [];

  ngOnInit(): void {
    this.cabeceros = [
      {
        key: 'numeroCuenta',
        label: 'Número de cuenta',
      },
      {
        key: 'nombre',
        label: 'Nombre',
      },
      {
        key: 'apellido',
        label: 'Apellido',
      },
      {
        key: 'carrera.nombre',
        label: 'Carrera',
      },
      {
        key: 'grupoAcademico.grado',
        label: 'Grado',
      },
      {
        key: 'grupoAcademico.numeroGrupo',
        label: 'Grupo',
      },
      {
        key: 'habilitado',
        label: 'Habilitado',
        template: this.estatusTemplate,
      },
    ];

    this.alumnosService
      .obtenerListado()
      .subscribe((response) => {
        this.alumnos.count = response.count;
        this.alumnos.rows = response.rows;
      });
  }

  agregarAlumno(): void {
    this.router.navigateByUrl('/admon/catalogos/alumnos/formulario');
  }

  eliminar(id: number | number[]): void {
    // this.alumnosService
    //   .eliminarUsuario(id)
    //   .pipe(
    //     tap((response) => this.snackBar.success(response.mensaje!)),
    //     switchMap(() => this.usuariosService.obtenerListadoUsuarios()),
    //   )
    //   .subscribe({
    //     next: (response) => {
    //       if (response.ok) {
    //         this.usuarios.count = response.count;
    //         this.usuarios.rows = response.rows;
    //       }
    //     },
    //   })
  }

  cambiarPagina(event: PageEvent): void {
    this.alumnosService
      .obtenerListado(event.pageSize, event.pageIndex + 1)
      .subscribe((response) => {
        this.alumnos.count = response.count;
        this.alumnos.rows = response.rows;
      });
  }

  buscar(value: string): void {
    this.alumnosService
      .obtenerListado(undefined, undefined, value)
      .subscribe({
        next: (response) => {
          if (response.ok) {
            this.alumnos.count = response.count;
            this.alumnos.rows = response.rows;
          }
        },
      })
  }
}
