export interface ServerResponse {
  ok: boolean;
  mensaje?: string;
}

export interface ListadoQuery {
  registrosPorPagina: number;
  pagina: number;
  q: string;
}

export type CamposControl = 'borradoLogico' | 'usuarioRegistroId' | 'usuarioModificacionId' | 'fechaRegistro' | 'fechaModificacion';
