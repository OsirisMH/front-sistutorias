import { Component, inject } from '@angular/core';
import { FormBuilder, FormControl, FormGroup, FormGroupDirective, NgForm, Validators } from '@angular/forms';
import { ErrorStateMatcher } from '@angular/material/core';
import { Router } from '@angular/router';
import {
  MatSnackBar,
  MatSnackBarHorizontalPosition,
  MatSnackBarVerticalPosition,
} from '@angular/material/snack-bar';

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
  private fb          = inject( FormBuilder );
  private router      = inject( Router );
  private authService = inject( AuthService );
  private snackBar    = inject( MatSnackBar );

  public horizontalPosition: MatSnackBarHorizontalPosition = 'start';
  public verticalPosition: MatSnackBarVerticalPosition = 'bottom';
  public matcher = new MyErrorStateMatcher();
  public ocultar = true;
  public error = false;
  public cargando = false;

  get tipoInputPassword() {
    return this.ocultar ? 'password' : 'text';
  }

  public miFormulario: FormGroup = this.fb.group({
    usuario: ['', [ Validators.required ]],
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

    this.cargando = true;
    this.miFormulario.disable();
    const { usuario, password } = this.miFormulario.value;

    this.authService.iniciarSesion(usuario, password)
      .subscribe({
        next: () => {
          this.router.navigateByUrl( '/admon/inicio' );
          this.cargando = false;
          this.miFormulario.enable();
        },
        error: (error) => {
          this.snackBar.open(error, 'Cerrar', {
            duration: 3000,
            horizontalPosition: this.horizontalPosition,
            verticalPosition: this.verticalPosition,
            panelClass: ['custom-snackbar']
          });
          this.cargando = false;
          this.miFormulario.enable();
        },
      });
  }
}
