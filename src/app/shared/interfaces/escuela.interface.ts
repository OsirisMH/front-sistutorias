import { ServerResponse } from 'server.interface';
import { Carrera, Grupo } from 'src/app/models';

export interface ObtenerCarrerasResponse extends ServerResponse {
  carreras: Pick<Carrera, 'id' | 'nombre'>[];
}

export interface ObtenerGruposResponse extends ServerResponse {
  grupos: Pick<Grupo, 'id' | 'numeroGrupo' | 'grado' | 'carreraId'>[];
}
