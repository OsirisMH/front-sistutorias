import { Component, inject } from '@angular/core';
import { FormBuilder, FormGroup, ValidationErrors, Validators } from '@angular/forms';
import { ActivatedRoute } from '@angular/router';
import { Location } from '@angular/common';
import { Subscription } from 'rxjs';
import { isBefore } from 'date-fns';

import { SnackBarService } from '../../../../../../shared/services/snack-bar.service';
import { AlumnosService } from '../../../usuarios/service/alumnos.service';
import { EscuelaService } from 'src/app/private/services/escuela.service';
import { Carrera, Grupo } from 'src/app/models';
import { ListadoAlumnos } from '../../interface/listado-alumnos-response.interface';

@Component({
  templateUrl: './form-page.component.html',
  styleUrls: ['./form-page.component.scss']
})
export class FormPageComponent {
  private activeRoute = inject(ActivatedRoute);
  private location = inject(Location);
  private fb = inject(FormBuilder);
  private snackBar = inject(SnackBarService);

  private alumnoService = inject(AlumnosService);
  private escuelaService = inject(EscuelaService);

  public formulario: FormGroup = this.fb.group({
    numeroCuenta:      ['', [Validators.required, Validators.pattern(/^[0-9]{8}$/)]],
    nombre:            ['', [Validators.required]],
    apellido:          ['', [Validators.required]],
    telefono:          ['', [Validators.required, Validators.pattern(/^[0-9]{10}$/)]],
    correoElectronico: ['', [Validators.required, Validators.email]],
    habilitado:        [true, [Validators.required]],

    carreraId:         ['', [Validators.required]],
    fechaIngreso:      ['', [Validators.required]],
    fechaCulminacion:  ['', [Validators.required]],
    grupoAcademicoId:  ['', [Validators.required]],

    becado:            [false, [Validators.required]],
    deportista:        [false, [Validators.required]],
    casaDeEstudiante:  [false, [Validators.required]],
    trabaja:           [false, [Validators.required]],
    padreDeFamilia:    [false, [Validators.required]],
    foraneo:           [false, [Validators.required]],
    condicionEspecial: [''],
  }, {
    validators: [
      this._validarFechas('anioIngreso', 'anioCulminacion'),
    ],
  });

  public alumnosSub: Subscription = new Subscription();
  public buscarAlumnoInput = this.fb.control('');
  public fotoSrc = '';
  public carreras: Pick<Carrera, 'id' | 'nombre'>[] = [];
  public grupos: Pick<Grupo, 'id' | 'numeroGrupo' | 'grado' | 'carreraId'>[] = [];

  get rol() { return this.formulario.get('rolId')?.value; }

  ngOnInit() {
    this.activeRoute.params.subscribe(({ id }) => {
      if (id) this._obtenerUsuarioPorId(id);
    });

    this._obtenerCarreras();
    this._obtenerGrupos();

    // this.alumnosSub = this.buscarAlumnoInput.valueChanges
    //   .pipe(
    //     debounceTime(300),
    //     switchMap((query) => this.alumnoService.obtenerSugerencias(query!))
    //   ).subscribe(({ rows }) => {
    //     this.alumnos = rows;
    //   });
  }

  ngOnDestroy() {
    this.alumnosSub.unsubscribe();
  }

  private _obtenerUsuarioPorId(id: number) {
    this.alumnoService.obtenerPorId(id)
      .subscribe(() => {

      });
  }

  private _obtenerCarreras() {
    this.escuelaService.obtenerCarreras()
      .subscribe(({ carreras }) => {
        this.carreras = carreras;
      });
  }

  private _obtenerGrupos() {
    this.escuelaService.obtenerGrupos()
      .subscribe(({ grupos }) => {
        this.grupos = grupos;
      });
  }

  private _validarFechas(campoFechaInicio: string, campoFechaFin: string) {
    return (formGroup: FormGroup): ValidationErrors | null => {
      const fechaInicioControl = formGroup.get(campoFechaInicio);
      const fechaFinControl = formGroup.get(campoFechaFin);

      if (!fechaInicioControl?.value || !fechaFinControl?.value) return null;

      const fechaInicio = new Date(fechaInicioControl.value);
      const fechaFin = new Date(fechaFinControl.value);

      if (isBefore(fechaInicio, fechaFin)) return null;

      fechaInicioControl.setErrors({ noEsAnterior: true });
      fechaFinControl.setErrors({ noEsPosterior: true });

      return { noEsAnterior: true, noEsPosterior: true };
    }
  }

  public hasError(field: string): boolean {
    return this.formulario.get(field)?.invalid && this.formulario.get(field)?.touched || false;
  }

  public mensajeError(field: string): string {
    const errors = this.formulario.controls[field].errors;
    let message = '';

    if (!errors) return message;

    if (errors['required']) {
      message = 'Este campo es requerido.';
    } else if (errors['pattern']) {
      message = `El formato del campo es inválido.`;
    } else if (errors['minlength']) {
      message = `Este campo debe tener al menos ${errors['minlength'].requiredLength} caracteres.`;
    } else if (errors['maxlength']) {
      message = `Este campo debe tener máximo ${errors['maxlength'].requiredLength} caracteres.`;
    } else if (errors['noEsIgual']) {
      message = 'Las contraseñas no coinciden.';
    } else if (errors['noEsPosterior']) {
      message = 'La fecha de inicio debe ser anterior a la fecha de culminación.';
    } else if (errors['noEsAnterior']) {
      message = 'La fecha de culminación debe ser posterior a la fecha de inicio.';
    } else if (errors['email']) {
      message = 'El correo electrónico no es válido.';
    }
    return message;
  }

  public regresar() { this.location.back(); }

  public guardar() {
    if (this.formulario.invalid) {
      this.formulario.markAllAsTouched();
      return;
    }

    this.alumnoService.crearAlumno(this.formulario.value)
      .subscribe(({ mensaje }) => {
        this.location.back();
        this.snackBar.success(mensaje!);
      });
  }
}
