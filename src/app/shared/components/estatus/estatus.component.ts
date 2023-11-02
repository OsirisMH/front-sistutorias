import { Component, Input } from '@angular/core';

@Component({
  selector: 'app-estatus',
  template: `
    <span
      class="px-2 border border-solid rounded-sm inline-flex text-xs leading-5 font-normal"
      [ngClass]="[estatus ? 'border-green-500 bg-green-50 text-green-700' : 'border-red-500 bg-red-50 text-red-700']"
    >
      {{ estatus ? 'Habilitado' : 'Deshabilitado' }}
    </span>
  `,
  styles: [],
})
export class EstatusComponent {
  @Input() estatus = false;
}
