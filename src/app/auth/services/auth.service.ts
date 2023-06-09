import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Injectable, computed, inject, signal } from '@angular/core';
import { Observable, catchError, map, of, tap, throwError } from 'rxjs';

import { environments } from 'src/environments/environments';
import { authEndpoint } from 'src/app/private/config/endpoints';

import { AuthEstatus, Usuario, ValidarTokenResponse } from '../interfaces';
import { IniciarSesionResponse } from '../interfaces';

@Injectable({
  providedIn: 'root'
})
export class AuthService {

  private readonly baseURL: string = environments.baseURL;
  private http = inject(HttpClient);

  private _usuarioActual = signal<Usuario | null>(null);
  private _authEstatus = signal<AuthEstatus>(AuthEstatus.VALIDANDO);

  public usuarioActual = computed(() => this._usuarioActual());
  public authEstatus = computed(() => this._authEstatus());

  constructor() {
    console.log('AuthService');
    this.validarEstatusAutenticacion().subscribe();
  }

  private setAutenticacion(usuario: Usuario, token: string): boolean {
    this._usuarioActual.set(usuario);
    this._authEstatus.set(AuthEstatus.AUTENTICADO);
    localStorage.setItem('token', token);
    
    return true;
  }

  iniciarSesion(username: string, password: string): Observable<boolean> {
    const url = `${this.baseURL}/${authEndpoint.iniciarSesion()}`;
    const body = { username, password };

    return this.http.post<IniciarSesionResponse>( url, body )
      .pipe(
        map(({ usuario, token }) => this.setAutenticacion(usuario, token)),
        catchError( err => throwError(() => err.error.mensaje))
      )
  }

  validarEstatusAutenticacion(): Observable<boolean> {
    const url = `${this.baseURL}/${authEndpoint.validarToken()}`;
    const token = localStorage.getItem('token');

    if ( !token ) {
      this.cerrarSesion();
      return of(false);
    }

    const headers = new HttpHeaders().set('Authorization', token);
    
    return this.http.get<ValidarTokenResponse>( url, { headers } )
      .pipe(
        map(({ usuario, token }) => this.setAutenticacion(usuario, token)),
        catchError(() => {
          this._authEstatus.set(AuthEstatus.NO_AUTENTICADO);
          return of(false);
        })
      )
  }

  cerrarSesion(): void {
    localStorage.removeItem('token');
    this._usuarioActual.set(null);
    this._authEstatus.set(AuthEstatus.NO_AUTENTICADO);
  }
}
