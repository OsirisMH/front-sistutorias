import { Component, Input } from '@angular/core';

@Component({
  selector: 'app-logo',
  template: `
    <div class="flex items-center gap-2">
      <img src="assets/images/FIC.png" alt="" width="32px" height="32px">
      <span class="text-base font-bold tracking-wider" [ngClass]="class">SYSTutorias</span>
    </div>
  `,
})
export class LogoComponent {
  @Input() class: string = 'text-blue-900';
}
