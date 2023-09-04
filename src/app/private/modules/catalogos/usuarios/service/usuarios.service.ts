import { HttpClient, HttpParams } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';

import { usuariosEndpoint } from 'src/app/private/configurations/endpoints';

import { BaseUsuarioResponseInterface, FormUsuarioInterface, PostUsuarioInterface } from '../interface/form-usuario.interface';
import { ListadoUsuariosResponse } from '../interface/listado-usuarios-response.interface';

@Injectable({
  providedIn: 'root'
})
export class UsuariosService {
  private http = inject( HttpClient );
  private endpoint = usuariosEndpoint;

  constructor() { }

  public obtenerListadoUsuarios(registrosPorPagina: number = 5, pagina: number = 1, txtBusqueda = '') {
    let params = new HttpParams()
      .append('txtBusqueda', txtBusqueda)
      .append('registrosPorPagina', registrosPorPagina)
      .append('pagina', pagina);

    console.log(params);

    return this.http.get<ListadoUsuariosResponse>(this.endpoint.listado(), { params });
  }
  public obtenerUsuarioPorID(id: string) { return this.http.get<FormUsuarioInterface>(this.endpoint.porID(id)); }
  public crearUsuario(usuario: PostUsuarioInterface) {
    const { imagen, ...restUsuario } = usuario;
    const formData = new FormData();

    formData.append('usuario', JSON.stringify(restUsuario));
    if (imagen) formData.append('imagen', imagen);

    return this.http.post<BaseUsuarioResponseInterface>(this.endpoint.base(), formData, {
      headers: { 'Content-Type': 'multipart/form-data' }
    });
  }
  public actualizarUsuario(id: string, usuario: PostUsuarioInterface) { return this.http.put<BaseUsuarioResponseInterface>(this.endpoint.porID(id), usuario); }
  public eliminarUsuario(id: string) { return this.http.delete<BaseUsuarioResponseInterface>(this.endpoint.porID(id)); };
}
