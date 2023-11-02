import { Component, Inject } from '@angular/core';
import { MAT_DIALOG_DATA } from '@angular/material/dialog';

@Component({
  selector: 'app-dialog-confirmar',
  templateUrl: './dialog-confirmar.component.html',
  styleUrls: ['./dialog-confirmar.component.scss']
})
export class DialogConfirmarComponent {
  constructor(@Inject(MAT_DIALOG_DATA) public data: any) {}
}
