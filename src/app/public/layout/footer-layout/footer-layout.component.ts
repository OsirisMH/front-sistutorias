import { Component } from '@angular/core';

@Component({
  selector: 'app-footer-layout',
  templateUrl: './footer-layout.component.html',
})
export class FooterLayoutComponent {
  get anioActual () {
    return new Date().getFullYear();
  }
}
