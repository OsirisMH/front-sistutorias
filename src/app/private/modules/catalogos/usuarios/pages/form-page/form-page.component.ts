import { Component, OnDestroy, OnInit, inject } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { Location } from '@angular/common';
import { FormBuilder, FormGroup, ValidationErrors, Validators } from '@angular/forms';
import { Subscription, debounceTime, switchMap } from 'rxjs';
import { MatAutocompleteSelectedEvent } from '@angular/material/autocomplete';

import { UsuariosService } from '../../service/usuarios.service';
import { SnackBarService } from 'src/app/shared/services/snack-bar.service';

import { Alumno } from '../../../alumnos/interface/listado-alumnos-response.interface';

@Component({
  templateUrl: './form-page.component.html',
  styleUrls: ['./form-page.component.scss']
})
export class FormPageComponent implements OnInit, OnDestroy {
  private activeRoute = inject(ActivatedRoute);
  private location = inject(Location);
  private fb = inject(FormBuilder);
  private snackBar = inject(SnackBarService);

  private usuarioService = inject(UsuariosService);

  public formulario: FormGroup = this.fb.group({
    username: ['', [Validators.required, Validators.minLength(6), Validators.maxLength(50)]],
    correoElectronico:   ['', [Validators.required, Validators.email]],
    password: ['', [Validators.required, Validators.minLength(8), Validators.maxLength(100)]],
    confirmarPassword: ['', [Validators.required]],
    rolId: ['', [Validators.required]],
    alumnoId: ['', []],
    maestroId: ['', []],
    habilitado: [1, [Validators.required]],
    imagen: [null],
  }, {
    validators: [
      this._validarPasswords('password', 'confirmarPassword'),
    ],
  });

  public alumnos: Alumno[] = [];
  public alumnosSub: Subscription = new Subscription();
  public buscarAlumnoInput = this.fb.control('');
  public fotoSrc = '';

  get rol() { return this.formulario.get('rolId')?.value; }

  ngOnInit() {
    this.activeRoute.params.subscribe(({ id }) => {
      if (id) this._obtenerUsuarioPorId(id);
    });

    this.alumnosSub = this.buscarAlumnoInput.valueChanges
      .pipe(
        debounceTime(300),
        switchMap((query) => this.usuarioService.obtenerSugerencias(query!))
      ).subscribe(({ rows }) => {
        this.alumnos = rows;
      });
  }

  ngOnDestroy() {
    this.alumnosSub.unsubscribe();
  }

  private _obtenerUsuarioPorId(id: number) {
    this.usuarioService.obtenerUsuarioPorID(id)
      .subscribe(({ username, correoElectronico, habilitado, rol, foto }) => {
        this.formulario.patchValue({
          username,
          correoElectronico,
          rolId: rol.id,
          habilitado,
        });

        this.fotoSrc = foto || '';
      });
  }

  private _validarPasswords(campo1: string, campo2: string) {
    return (formGroup: FormGroup): ValidationErrors | null => {
      const password = formGroup.get(campo1)?.value;
      const confirmarPassword = formGroup.get(campo2)?.value;

      if (password !== confirmarPassword) {
        formGroup.get(campo2)?.setErrors({ noEsIgual: true });
        return { noEsIgual: true };
      }

      formGroup.get(campo2)?.setErrors(null);
      return null;
    }
  }

  public hasError(field: string): boolean {
    return this.formulario.get(field)?.invalid && this.formulario.get(field)?.touched || false;
  }

  public getErrorMessage(field: string, label: string = field): string {
    const errors = this.formulario.controls[field].errors;
    let message = '';

    if (!errors) return message;

    if (errors['required']) {
      message = `El ${label} es requerido.`;
    } else if (errors['minlength']) {
      message = `Este campo debe tener al menos ${errors['minlength'].requiredLength} caracteres.`;
    } else if (errors['maxlength']) {
      message = `Este campo debe tener máximo ${errors['maxlength'].requiredLength} caracteres.`;
    } else if (errors['noEsIgual']) {
      message = 'Las contraseñas no coinciden.';
    } else if (errors['email']) {
      message = 'El correo electrónico no es válido.';
    }
    return message;
  }

  public changeImage(imagen: File | null) {
    this.formulario.get('imagen')?.setValue(imagen);
  }

  public regresar() { this.location.back(); }

  public guardar() {
    if (this.formulario.invalid) {
      this.formulario.markAllAsTouched();
      return;
    }

    this.usuarioService.crearUsuario(this.formulario.value)
      .subscribe(({ mensaje }) => {
        this.location.back();
        this.snackBar.success(mensaje!);
      });
  }

  public onSeleccionarAlumno(event: MatAutocompleteSelectedEvent) {
    const alumno = event.option.value as Alumno;
    this.formulario.get('alumnoId')?.setValue(alumno.id);

    console.log(alumno);
    this.buscarAlumnoInput.setValue(`${alumno.nombre} ${alumno.apellido}`);
  }
}
