import { Component, inject } from '@angular/core';
import { FormBuilder, FormControl, FormGroupDirective, NgForm, Validators } from '@angular/forms';
import { ErrorStateMatcher } from '@angular/material/core';
import { Router } from '@angular/router';

import { AuthService } from '../../services/auth.service';

export class MyErrorStateMatcher implements ErrorStateMatcher {
  isErrorState(control: FormControl | null, form: FormGroupDirective | NgForm | null): boolean {
    const isSubmitted = form && form.submitted;
    return !!(control && control.invalid && (control.dirty || control.touched || isSubmitted));
  }
}

@Component({
  selector: 'app-login-page',
  templateUrl: './login-page.component.html',
  styleUrls: ['./login-page.component.scss'],
})
export class LoginPageComponent {
  private fb = inject( FormBuilder );
  private router = inject( Router );
  private authService = inject( AuthService );

  public matcher = new MyErrorStateMatcher();
  public ocultar = true;
  public error = false;

  public miFormulario = this.fb.group({
    email: ['', [ Validators.required ]],
    password: ['', [ Validators.required ]],
  });

  tieneError( campo: string ): boolean {
    return Boolean(
      this.miFormulario.get( campo )?.invalid &&
      this.miFormulario.get( campo )?.dirty
    );
  }

  obtenerMensajeError( campo: string ): string {
    const { required } = this.miFormulario.get( campo )?.errors!;
    
    if ( required ) return 'El correo es obligatorio';

    return '';
  }

  iniciarSesion() {
    if ( this.miFormulario.invalid ) {
      this.miFormulario.markAllAsTouched();
      return;
    }

    this.authService.iniciarSesion( this.miFormulario.value.email!, this.miFormulario.value.password! )
      .subscribe((resp: any) => {
        if ( resp.ok === true ) {
          console.log( 'Inició sesión' );
          this.router.navigateByUrl( '/admon/inicio' );
        } else {
          this.error = true;
        }
      });
  }
}
