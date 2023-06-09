import { Component, computed, effect, inject } from '@angular/core';
import { AuthService } from './auth/services/auth.service';
import { Router } from '@angular/router';
import { AuthEstatus } from './auth/interfaces';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.scss']
})
export class AppComponent {
  private authService = inject( AuthService );
  private router      = inject( Router );

  public autenticacionFinalizada = computed<boolean>(() => {
    if ( this.authService.authEstatus() === AuthEstatus.VALIDANDO ) {
      return false;
    }

    return true;
  });

  public authEstatusChangedEffect = effect(() => {
    const rutaSoliciada = localStorage.getItem('url');
    const prefijo = this.router.url.split('/')[1];
    switch( this.authService.authEstatus() ) {
      case AuthEstatus.VALIDANDO:
        return;
      case AuthEstatus.AUTENTICADO:
        if ( rutaSoliciada ) {
          localStorage.removeItem('url');
          this.router.navigateByUrl( rutaSoliciada || '/admon/inicio' );
        }
        return;
      case AuthEstatus.NO_AUTENTICADO:
        if ( prefijo === 'admon' ) {
          this.router.navigateByUrl( '/auth/login' );
        }
        return;
    }
  });
}
