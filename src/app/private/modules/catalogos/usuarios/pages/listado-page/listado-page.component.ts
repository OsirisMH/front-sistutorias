import { Component, OnInit, TemplateRef, ViewChild, inject } from '@angular/core';
import { Router } from '@angular/router';
import { PageEvent } from '@angular/material/paginator';

import { UsuariosService } from '../../service/usuarios.service';

import { TableHeader } from 'src/app/shared/components/listado/listado.component';
import { AvatarComponent } from 'src/app/shared/components/avatar/avatar.component';
import { EstatusComponent } from 'src/app/shared/components/estatus/estatus.component';
import { DetailCellComponent } from 'src/app/shared/components/detail-cell/detail-cell.component';

import { FindAndCountAllUsuarios, Usuario } from '../../interface/listado-usuarios-response.interface';

interface Rol {
  nombre: string;
  tipo: string;
  correo: string;
}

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

  public headers: TableHeader[] = [];
  public usuarios: FindAndCountAllUsuarios = { count: 0, rows: [] };

  ngOnInit(): void {
    this.headers = [
      {
        label: 'Usuario',
        template: this.avatarTemplate,
        dataPipe: this.handleUser.bind(this),
      },
      {
        key: 'perfil.nombre',
        label: 'Tipo de usuario',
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
        this.usuarios = response.usuarios;
      });
  }

  handelRol({ asesor, tutor }: Usuario): Rol {
    const tipoUsuario = {
      nombre: 'Sin asignar',
      tipo: '- - -',
      correo: '',
    }

    if (asesor) {
      tipoUsuario.nombre = asesor.alumno.nombreCompleto;
      tipoUsuario.tipo = 'Asesor';
      tipoUsuario.correo = asesor.alumno.correo;
    }

    if (tutor) {
      tipoUsuario.nombre = tutor.maestro.nombreCompleto;
      tipoUsuario.tipo = 'Tutor';
      tipoUsuario.correo = tutor.maestro.correo;
    }

    return tipoUsuario;
  }

  handleUser(user: Usuario) {
    const rol = this.handelRol(user);

    return {
      username: user.username,
      profilePicture: user.fotoUrl,
      email: rol.correo || '- - -',
    }
  }

  addUser(): void {
    this.router.navigateByUrl('/admon/catalogos/usuarios/formulario');
  }

  updateUser(id: string): void {
    this.router.navigateByUrl(`/admon/catalogos/usuarios/formulario/${id}`);
  }

  changePage(event: PageEvent): void {
    this.usuariosService
      .obtenerListadoUsuarios(event.pageSize, event.pageIndex + 1)
      .subscribe((response) => {
        this.usuarios = response.usuarios;
      });
  }

  searchUser(value: string): void {
    this.usuariosService
      .obtenerListadoUsuarios(undefined, undefined, value)
      .subscribe((response) => {
        this.usuarios = response.usuarios;
      });
  }
}
