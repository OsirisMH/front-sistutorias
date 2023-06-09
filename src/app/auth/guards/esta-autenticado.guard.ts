import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { AuthService } from '../services/auth.service';
import { AuthEstatus } from '../interfaces';

export const estaAutenticadoGuard: CanActivateFn = (route, state) => {
  const authService = inject( AuthService );
  const router = inject( Router );

  if ( authService.authEstatus() === AuthEstatus.AUTENTICADO ) {
    return true;
  }
  
  const url = state.url;
  localStorage.setItem( 'url', url );

  router.navigateByUrl( '/auth/login' );

  return false;
};
