import { ServerResponse } from 'server.interface';
import { Rol } from 'src/app/models';

export interface FormUsuario {
  username: string;
  correoElectronico: string;
  password: string;
  confirmarPassword: string;
  rolId: number;
  alumnoId: number | null;
  maestroId: number | null;
  habilitado: boolean;
  imagen: File | null;
};

export interface PostUsuario extends Omit<FormUsuario, "confirmarPassword"> { };

export interface ObtenerUsuarioResponse extends ServerResponse {
  username: string;
  correoElectronico: string;
  rol: Pick<Rol, "id" | "nombre">;
  habilitado: boolean;
  foto?: string;
};

export interface PostUsuarioResponse extends ServerResponse { };

