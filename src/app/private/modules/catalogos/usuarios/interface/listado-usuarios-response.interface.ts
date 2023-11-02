import {
  Alumno as AlumnoModelo,
  Asesor as AsesorModelo,
  Maestro as MaestroModelo,
  Tutor as TutorModelo,
  Usuario as UsuarioModelo,
} from 'src/app/models';
import { FindAndCountAll } from 'src/app/shared/interfaces/sequelize.interface';
import { ServerResponse } from '../../../../../../../server.interface';

export interface ObtenerListadoUsuariosResponse extends ServerResponse, FindAndCountAll<Usuario> { }

export interface EliminarUsuarioResponse extends ServerResponse { }

export interface Usuario extends Pick<UsuarioModelo, 'id' | 'username' | 'foto' | 'correoElectronico' | 'habilitado'> {
  alumno: Alumno;
  maestro: Maestro;
}

export interface ListadoUsuarios extends FindAndCountAll<Usuario> { }

export interface Alumno extends Pick<AlumnoModelo, 'id' | 'nombre' | 'apellido'> {
  asesor: AsesorModelo;
}

export interface Maestro extends Pick<MaestroModelo, 'id' | 'nombre' | 'apellido'> {
  tutor: TutorModelo;
}

export interface SugerenciaAlumno extends Pick<AlumnoModelo, 'id' | 'nombre' | 'apellido'> {
  nombreCompleto: string;
}
