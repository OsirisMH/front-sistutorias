import { Component, OnInit, inject } from '@angular/core';
import { Location } from '@angular/common';
import { FormBuilder, FormGroup, ValidationErrors, Validators } from '@angular/forms';
import {Observable} from 'rxjs';
import { map, startWith } from 'rxjs/operators';

import { UsuariosService } from '../../service/usuarios.service';

@Component({
  templateUrl: './form-page.component.html',
  styleUrls: ['./form-page.component.scss']
})
export class FormPageComponent implements OnInit {
  private location = inject(Location);
  private fb = inject(FormBuilder);
  private usuarioService = inject(UsuariosService);
  private _alumnos: string[] = ['No aplica'];
  private _maestros: string[] = ['No aplica'];

  alumnosFiltrados: Observable<string[]> = new Observable<string[]>();
  maestrosFiltrados: Observable<string[]> = new Observable<string[]>();

  formulario: FormGroup = this.fb.group({
    username: ['', [Validators.required, Validators.minLength(6), Validators.maxLength(50)]],
    password: ['', [Validators.required, Validators.minLength(8), Validators.maxLength(100)]],
    confirmarPassword: ['', [Validators.required]],
    perfilId: ['', [Validators.required]],
    habilitado: [1, [Validators.required]],
    imagen: [null],
  }, {
    validators: [
      this._validarPasswords('password', 'confirmarPassword'),
    ],
  });

  get existenAsesoresAlumnos(): boolean {
    return this._alumnos.length > 0;
  }

  get existenAsesoresMaestros(): boolean {
    return this._maestros.length > 0;
  }

  ngOnInit() {
    this.alumnosFiltrados = this.formulario.get('alumnoAsesorId')?.valueChanges
      .pipe(
        startWith(''),
        map(value => this._filtrarAlumnos(value || '')),
    )!;

    this.maestrosFiltrados = this.formulario.get('maestroAsesorId')?.valueChanges
      .pipe(
        startWith(''),
        map(value => this._filtrarMaestros(value || '')),
    )!;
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

  private _filtrarAlumnos(value: string): string[] {
    const valorAFiltrar = value.toLowerCase();
    return this._alumnos.filter(alumno => alumno.toLowerCase().includes(valorAFiltrar));
  }

  private _filtrarMaestros(value: string): string[] {
    const valorAFiltrar = value.toLowerCase();
    return this._maestros.filter(maestro => maestro.toLowerCase().includes(valorAFiltrar));
  }

  public hasError(field: string): boolean {
    return this.formulario.get(field)?.invalid && this.formulario.get(field)?.touched || false;
  }

  public getErrorMessage(field: string): string {
    const errors = this.formulario.controls[field].errors;
    let message = '';

    if (!errors) return message;

    if (errors['required']) {
      message = 'Este campo es requerido.';
    } else if (errors['minlength']) {
      message = `Este campo debe tener al menos ${errors['minlength'].requiredLength} caracteres.`;
    } else if (errors['maxlength']) {
      message = `Este campo debe tener máximo ${errors['maxlength'].requiredLength} caracteres.`;
    } else if (errors['noEsIgual']) {
      message = 'Las contraseñas no coinciden.';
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
      .subscribe((response) => {
        if (response.ok) this.location.back();
      });
  }
}
