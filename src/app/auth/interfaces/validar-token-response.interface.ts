import { Usuario } from './usuario.interface';

export interface ValidarTokenResponse {
  ok:      boolean;
  usuario: Usuario;
  token:   string;
}