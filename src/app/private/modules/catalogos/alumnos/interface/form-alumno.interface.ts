import { ServerResponse } from "server.interface";

export interface FormAlumno {
  numeroCuenta: string;
  nombre: string;
  apellido: string;
  telefono: string;
  correoElectronico: string;
  habilitado: boolean;
  carreraId: number;
  fechaIngreso: string;
  fechaCulminacion: string;
  grupoAcademicoId: number;
  becado: boolean;
  deportista: boolean;
  casaDeEstudiante: boolean;
  trabaja: boolean;
  padreDeFamilia: boolean;
  foraneo: boolean;
  condicionEspecial: string;
}

export interface PostAlumno extends FormAlumno { };

export interface PostAlumnoResponse extends ServerResponse { };
