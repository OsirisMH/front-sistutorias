import { Usuario } from './usuario.interface';

export interface IniciarSesionResponse {
  ok:      boolean;
  usuario: Usuario;
  token:   string;
}