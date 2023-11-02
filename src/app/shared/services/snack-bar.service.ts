import { Injectable } from '@angular/core';
import { MatSnackBar } from '@angular/material/snack-bar';
import { SnackBarComponent, SnackType } from '../components/snack-bar/snack-bar.component';

@Injectable({
  providedIn: 'root',
})
export class SnackBarService {
  constructor(private _snackBar: MatSnackBar) {}

  success(mensaje: string) {
    this._snackBar.openFromComponent(SnackBarComponent, {
      data: {
        snackType: SnackType.SUCCESS,
        snackMessage: mensaje,
      },
      horizontalPosition: 'center',
      verticalPosition: 'top',
      panelClass: 'snackbar-success',
      announcementMessage: 'Mensaje de éxito',
      duration: 3000,
    });
  }

  error(mensaje: string) {
    this._snackBar.openFromComponent(SnackBarComponent, {
      data: {
        snackType: SnackType.ERROR,
        snackMessage: mensaje,
      },
      horizontalPosition: 'center',
      verticalPosition: 'top',
      panelClass: 'snackbar-error',
      announcementMessage: 'Mensaje de error',
      duration: 3000,
    });
  }

  serverError(mensaje: string) {
    const mensajeError = mensaje || 'Ha ocurrido un error inesperado, por favor intente más tarde';
    this._snackBar.openFromComponent(SnackBarComponent, {
      data: {
        snackType: SnackType.ERROR,
        snackMessage: mensajeError,
      },
      horizontalPosition: 'center',
      verticalPosition: 'top',
      panelClass: 'snackbar-error',
      announcementMessage: 'Mensaje de error',
      duration: 3000,

    });
  }
}
