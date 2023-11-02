import { Component, OnInit, TemplateRef, ViewChild, inject } from '@angular/core';
import { Router } from '@angular/router';
import { PageEvent } from '@angular/material/paginator';

import { UsuariosService } from '../../service/usuarios.service';
import { SnackBarService } from 'src/app/shared/services/snack-bar.service';

import { TableHeader } from 'src/app/shared/components/listado/listado.component';
import { AvatarComponent } from 'src/app/shared/components/avatar/avatar.component';
import { EstatusComponent } from 'src/app/shared/components/estatus/estatus.component';
import { DetailCellComponent } from 'src/app/shared/components/detail-cell/detail-cell.component';

import { Rol } from 'src/app/models';
import { ListadoUsuarios, Usuario } from '../../interface/listado-usuarios-response.interface';
import { catchError, pipe, switchMap, tap } from 'rxjs';

@Component({
  templateUrl: './listado-page.component.html',
  styleUrls: ['./listado-page.component.scss'],
})
export class ListadoPageComponent implements OnInit {
  @ViewChild('avatarTemplate', { static: true }) avatarTemplate!: TemplateRef<AvatarComponent>;
  @ViewChild('estatusTemplate', { static: true }) estatusTemplate!: TemplateRef<EstatusComponent>;
  @ViewChild('rolTemplate', { static: true }) rolTemplate!: TemplateRef<DetailCellComponent>;

  private usuariosService = inject(UsuariosService);
  private router = inject(Router);
  private snackBar = inject(SnackBarService);

  public headers: TableHeader[] = [];
  public usuarios: ListadoUsuarios = { count: 0, rows: [] };

  ngOnInit(): void {
    this.headers = [
      {
        label: 'Usuario',
        template: this.avatarTemplate,
        dataPipe: this.handleUser.bind(this),
      },
      {
        key: 'rol.nombre',
        label: 'Rol',
      },
      {
        label: 'Asesor / Tutor',
        template: this.rolTemplate,
        dataPipe: this.handelRol
      },
      {
        key: 'habilitado',
        label: 'Habilitado',
        template: this.estatusTemplate,
      },
    ];

    this.usuariosService
      .obtenerListadoUsuarios()
      .subscribe((response) => {
        this.usuarios.count = response.count;
        this.usuarios.rows = response.rows;
      });
  }

  handelRol({ alumno, maestro }: Usuario): Partial<Rol> {
    const tipoUsuario = {
      nombre: 'Sin asignar',
      tipo: '- - -',
      correo: '',
    }

    if (alumno) {
      tipoUsuario.nombre = alumno.nombre + ' ' + alumno.apellido;
      tipoUsuario.tipo = alumno.asesor ? 'Asesor' : 'Alumno';
    }

    if (maestro) {
      tipoUsuario.nombre = maestro.nombre + ' ' + maestro.apellido;
      tipoUsuario.tipo = maestro.tutor ? 'Tutor' : 'Maestro';
    }

    return tipoUsuario;
  }

  handleUser(user: Usuario) {
    const rol = this.handelRol(user);

    return {
      username: user.username,
      profilePicture: user.foto,
      email: user.correoElectronico,
    }
  }

  addUser(): void {
    this.router.navigateByUrl('/admon/catalogos/usuarios/formulario');
  }

  updateUser(id: number): void {
    this.router.navigateByUrl(`/admon/catalogos/usuarios/formulario/${id}`);
  }

  deleteUser(id: number | number[]): void {
    this.usuariosService
      .eliminarUsuario(id)
      .pipe(
        tap((response) => this.snackBar.success(response.mensaje!)),
        switchMap(() => this.usuariosService.obtenerListadoUsuarios()),
      )
      .subscribe({
        next: (response) => {
          if (response.ok) {
            this.usuarios.count = response.count;
            this.usuarios.rows = response.rows;
          }
        },
      })
  }

  changePage(event: PageEvent): void {
    this.usuariosService
      .obtenerListadoUsuarios(event.pageSize, event.pageIndex + 1)
      .subscribe((response) => {
        this.usuarios.count = response.count;
        this.usuarios.rows = response.rows;
      });
  }

  searchUser(value: string): void {
    this.usuariosService
      .obtenerListadoUsuarios(undefined, undefined, value)
      .subscribe({
        next: (response) => {
          if (response.ok) {
            this.usuarios.count = response.count;
            this.usuarios.rows = response.rows;
          }
        },
      })
  }
}
