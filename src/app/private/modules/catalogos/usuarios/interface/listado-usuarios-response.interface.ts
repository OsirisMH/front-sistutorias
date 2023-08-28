import { FindAndCountAll } from 'src/app/shared/interfaces/sequelize.interface';

export interface ListadoUsuariosResponse {
  ok:       boolean;
  usuarios: FindAndCountAllUsuarios;
}

export interface FindAndCountAllUsuarios extends FindAndCountAll<Usuario> { }

export interface Usuario {
  id:         number;
  username:   string;
  habilitado: boolean;
  perfil:     Perfil;
  fotoUrl?:   string;
  asesor:     Asesor | null;
  tutor:      Tutor  | null;
}

export interface Asesor {
  id: number;
  alumno: Alumno;
}

export interface Alumno {
  id: number;
  nombreCompleto: string;
  correo: string;
}

export interface Tutor {
  id: number;
  maestro: Maestro;
}

export interface Maestro {
  id: number;
  nombreCompleto: string;
  correo: string;
}

export interface Perfil {
  id:     number;
  nombre: string;
}
