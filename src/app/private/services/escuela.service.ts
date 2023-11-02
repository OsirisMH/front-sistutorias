import { HttpClient } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';

import { escuelaEndpoint } from '../configurations/endpoints';
import { ObtenerCarrerasResponse, ObtenerGruposResponse } from 'src/app/shared/interfaces/escuela.interface';

@Injectable({
  providedIn: 'root'
})
export class EscuelaService {
  private http = inject( HttpClient );
  private endpoint = escuelaEndpoint;

  constructor() { }

  obtenerCarreras() {
    return this.http.get<ObtenerCarrerasResponse>(this.endpoint.carreras());
  }

  obtenerGrupos() {
    return this.http.get<ObtenerGruposResponse>(this.endpoint.grupos());
  }
}
