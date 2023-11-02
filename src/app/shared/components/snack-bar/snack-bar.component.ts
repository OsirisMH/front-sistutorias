import { Component, Inject } from '@angular/core';
import { MAT_SNACK_BAR_DATA } from '@angular/material/snack-bar';

export enum SnackType {
  SUCCESS = 'Success',
  ERROR = 'Error',
  WARN = 'Warn',
  INFO = 'Info',
}

@Component({
  selector: 'app-snack-bar',
  templateUrl: './snack-bar.component.html',
  styleUrls: ['./snack-bar.component.scss']
})
export class SnackBarComponent {
  constructor(@Inject(MAT_SNACK_BAR_DATA) public data: any) { }

  get getIcon() {
    switch (this.data.snackType) {
      case SnackType.SUCCESS:
        return 'task_alt';
      case SnackType.ERROR:
        return 'cancel';
      case SnackType.WARN:
        return 'warning';
      case SnackType.INFO:
        return 'info';
      default:
        return 'done';
    }
  }
}
