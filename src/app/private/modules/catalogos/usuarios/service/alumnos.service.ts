import { HttpClient, HttpParams } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';

import { alumnosEndpoint } from 'src/app/private/configurations/endpoints';
import { PostAlumno, PostAlumnoResponse } from '../../alumnos/interface/form-alumno.interface';

@Injectable({
  providedIn: 'root'
})
export class AlumnosService {
  private http = inject( HttpClient );
  private endpoint = alumnosEndpoint;

  constructor() { }

  obtenerListado(registrosPorPagina: number = 5, pagina: number = 1, txtBusqueda = '') {
    let params = new HttpParams()
      .append('txtBusqueda', txtBusqueda)
      .append('registrosPorPagina', registrosPorPagina)
      .append('pagina', pagina);

    return this.http.get<any>(this.endpoint.listado(), { params });
  }

  obtenerPorId(id: number) { return this.http.get<any>(this.endpoint.porID(id)); }

  crearAlumno( alumno: PostAlumno ) { return this.http.post<PostAlumnoResponse>(this.endpoint.base(), alumno); }
}
