export interface Grupo {
  id: number;
  numeroGrupo: number;
  grado: number;
  turno: string;
  carreraId: number;
  aulaId: number;
  habilitado: boolean;
  usuarioRegistroId: number;
  usuarioModificacionId?: number;
  fechaRegistro: Date;
  fechaModificacion?: Date;
  borradoLogico?: Date;
}
