import { HttpErrorResponse, HttpEvent, HttpHandler, HttpHeaders, HttpInterceptor, HttpRequest } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';


import { Observable, throwError } from 'rxjs';
import { catchError, finalize } from 'rxjs/operators';

import { LoadingService } from '../services/loading.service';

import { environments } from 'src/environments/environments';
import { SnackBarService } from '../../shared/services/snack-bar.service';

@Injectable()
export class TokenInterceptorService implements HttpInterceptor {
  private loadingService = inject(LoadingService);
  private snackBar = inject(SnackBarService);

  private baseUrl: string;

  private get token(): string  {
    return localStorage.getItem('token') || '';
  }

  private get headers(): HttpHeaders {
    return new HttpHeaders({
      'Authorization': this.token
    });
  }

  constructor() {
    this.baseUrl = environments.baseURL;
  }

  intercept(req: HttpRequest<any>, next: HttpHandler): Observable<HttpEvent<any>> {
    this.loadingService.show();
    const headers = this.headers
    const reqClone = req.clone({headers, url: `${this.baseUrl}${req.url}`});

    return next.handle(reqClone)
      .pipe(
        catchError((err: HttpErrorResponse) => throwError(() => this.snackBar.serverError(err.error.mensaje))),
        finalize(() => this.loadingService.hide())
      )
  }
}
