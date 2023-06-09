import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { AuthService } from '../services/auth.service';
import { AuthEstatus } from '../interfaces';

export const noEstaAutenticadoGuard: CanActivateFn = (route, state) => {
  const authService = inject( AuthService );
  const router = inject( Router );

  if ( authService.authEstatus() === AuthEstatus.AUTENTICADO ) {
    router.navigateByUrl( '/admon/inicio' );
    return false;
  }
  
  return true;
};
