import { Component, inject } from '@angular/core';
import { FormBuilder, FormControl, FormGroupDirective, NgForm, Validators } from '@angular/forms';
import { ErrorStateMatcher } from '@angular/material/core';
import { Router } from '@angular/router';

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

  public matcher = new MyErrorStateMatcher();
  public ocultar = true;
  public error = false;

  public miFormulario = this.fb.group({
    email: ['', [ Validators.required, Validators.email ]],
    password: ['', [ Validators.required ]],
  });

  tieneError( campo: string ): boolean {
    return Boolean(
      this.miFormulario.get( campo )?.invalid &&
      this.miFormulario.get( campo )?.dirty
    );
  }

  obtenerMensajeError( campo: string ): string {
    const { required, email } = this.miFormulario.get( campo )?.errors!;
    
    if ( required ) return 'El correo es obligatorio';
    if ( email ) return 'El correo no tiene un formato válido';

    return '';
  }

  iniciarSesion() {
    if ( this.miFormulario.invalid ) {
      this.miFormulario.markAllAsTouched();
      return;
    }

    console.log( this.miFormulario.value );
    this.router.navigateByUrl( '/admon/inicio' );
  }
}
