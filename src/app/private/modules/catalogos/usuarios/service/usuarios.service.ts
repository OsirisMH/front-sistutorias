import { HttpClient, HttpParams } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';
import { Observable } from 'rxjs';

import { alumnosEndpoint, usuariosEndpoint } from 'src/app/private/configurations/endpoints';

import {
  ObtenerUsuarioResponse,
  PostUsuario,
  PostUsuarioResponse,
} from '../interface/form-usuario.interface';

import {
  EliminarUsuarioResponse,
  ObtenerListadoUsuariosResponse,
} from '../interface/listado-usuarios-response.interface';

import { ObtenerListadoAlumnosResponse } from '../../alumnos/interface/listado-alumnos-response.interface';

@Injectable({
  providedIn: 'root'
})
export class UsuariosService {
  private http = inject( HttpClient );
  private endpoint = usuariosEndpoint;

  constructor() { }

  obtenerListadoUsuarios(registrosPorPagina: number = 5, pagina: number = 1, txtBusqueda = '') {
    let params = new HttpParams()
      .append('txtBusqueda', txtBusqueda)
      .append('registrosPorPagina', registrosPorPagina)
      .append('pagina', pagina);

    return this.http.get<ObtenerListadoUsuariosResponse>(this.endpoint.listado(), { params });
  }

  obtenerUsuarioPorID(id: number) { return this.http.get<ObtenerUsuarioResponse>(this.endpoint.porID(id)); }

  crearUsuario( usuario: PostUsuario ) {
    const { imagen, ...restUsuario } = usuario;
    const formData = new FormData();

    formData.append('usuario', JSON.stringify(restUsuario));
    if (imagen) formData.append('imagen', imagen);

    return this.http.post<PostUsuarioResponse>(this.endpoint.base(), formData, {
      headers: { 'Content-Type': 'multipart/form-data' }
    });
  }

  // public actualizarUsuario(id: string, usuario: PostUsuarioInterface) { return this.http.put<BaseUsuarioResponseInterface>(this.endpoint.porID(id), usuario); }

  eliminarUsuario(id: number | number[]) {
    if (Array.isArray(id)) {
      let params = new HttpParams().append('listaId', id.join(','));
      return this.http.delete<EliminarUsuarioResponse>(this.endpoint.porID(), { params });
    }

    return this.http.delete<EliminarUsuarioResponse>(this.endpoint.porID(id));
  };

  obtenerSugerencias(query: string): Observable<ObtenerListadoAlumnosResponse> {
    return this.http.get<ObtenerListadoAlumnosResponse>(alumnosEndpoint.listado({
      q: query, registrosPorPagina: 6, pagina: 1, sinUsuario: 1, habilitado: 1,
    }));
  }
}
