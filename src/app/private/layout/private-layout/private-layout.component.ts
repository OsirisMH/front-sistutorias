import { Component, inject } from '@angular/core';
import { NgxSpinnerService } from 'ngx-spinner';
import { AuthService } from 'src/app/auth/services/auth.service';

@Component({
  templateUrl: './private-layout.component.html',
  styleUrls: ['./private-layout.component.scss']
})
export class PrivateLayoutComponent {  
  private authService = inject( AuthService );
  private spinner     = inject( NgxSpinnerService );

  constructor() { this.spinner.show(); }

  public colapsarMenu() {
    const sidebarElement = document.querySelector('aside');
    sidebarElement?.classList.toggle('collapsed');
  }

  public cerrarSesion() {
    this.authService.cerrarSesion();
  }
}
