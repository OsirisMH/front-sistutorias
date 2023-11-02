import { Component, Input } from '@angular/core';

@Component({
  selector: 'app-detail-cell',
  template: `
    <td class="py-1 whitespace-nowrap text-xs">
      <div class="text-sm text-gray-900">{{ label }}</div>
      <div class="text-sm text-gray-500">{{ detail }}</div>
    </td>
  `
})
export class DetailCellComponent {
  @Input() label: string = '';
  @Input() detail: string = '';
}
