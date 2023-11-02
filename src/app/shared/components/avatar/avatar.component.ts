import { Component, Input } from '@angular/core';

@Component({
  selector: 'app-avatar',
  template: `
    <div class="flex items-center">
      <div class="flex-shrink-0 h-10 w-10">
        <div class="h-10 w-10 rounded-full absolute bg-slate-400 animate-pulse"></div>
        <img
          class="h-10 w-10 rounded-full object-cover"
          [src]="image"
          [alt]="name"
          (error)="handleImageError()"
          onload="this.previousElementSibling.style.display='none'"
        >
      </div>
      <div class="ml-4">
        <div class="text-sm font-medium text-gray-900">
          {{ name }}
        </div>
        <div class="text-sm text-gray-500">
          {{ email }}
        </div>
      </div>
    </div>
  `,
  styles: [],
})
export class AvatarComponent {
  @Input() name: string = '';
  @Input() email: string = '';
  @Input() image: string = '';

  handleImageError(): void {
    this.image = 'https://ui-avatars.com/api/?name=' + this.name + '&background=3656ac&color=fff';
  }
}
