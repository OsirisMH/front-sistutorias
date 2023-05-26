import { HttpClient } from '@angular/common/http';
import { Injectable, inject, signal } from '@angular/core';
import { Observable, of } from 'rxjs';

import { environments } from 'src/environments/environments';

@Injectable({
  providedIn: 'root'
})
export class AuthService {

  private readonly baseURL: string = environments.baseURL;
  private http = inject(HttpClient);

  constructor() { }

  iniciarSesion(username: string, password: string): Observable<boolean> {
    return this.http.post<any>(`${this.baseURL}/api/v1/auth/iniciar-sesion`, { username, password });
  }
}
