import { Alumno as AlumnoModelo } from 'src/app/models';
import { FindAndCountAll } from 'src/app/shared/interfaces/sequelize.interface';
import { CamposControl, ServerResponse } from '../../../../../../../server.interface';

export interface ObtenerListadoAlumnosResponse extends ServerResponse, FindAndCountAll<Alumno> { }

export interface ListadoAlumnos extends FindAndCountAll<Alumno> { }

export interface Alumno extends Omit<AlumnoModelo, CamposControl> {
  detalleAlumno: Omit<AlumnoModelo, CamposControl>;
}
