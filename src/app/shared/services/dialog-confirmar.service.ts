import { Injectable } from '@angular/core';
import { MatDialog } from '@angular/material/dialog';

import { DialogConfirmarComponent } from '../components/dialog-confirmar/dialog-confirmar.component';

export enum TipoConfirmacion {
  ELIMINAR = 'eliminar',
  ACTIVAR = 'activar',
  ACTUALIZAR = 'actualizar',
}

@Injectable({
  providedIn: 'root'
})
export class DialogConfirmarService {
  constructor(public dialog: MatDialog) {}

  abrirConfirmarEliminacion(titulo: string = '¿Eliminar registro?', descripcion: string = 'Una vez eliminado el registro no se podrá recuperar.') {
    const dialogRef = this.dialog.open(DialogConfirmarComponent, {
      data: {
        tipo: TipoConfirmacion.ELIMINAR,
        titulo,
        descripcion,
        labelBoton: 'Eliminar',
      },
    });

    return dialogRef.afterClosed();
  }
}
