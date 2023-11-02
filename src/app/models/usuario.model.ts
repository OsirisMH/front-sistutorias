export interface Usuario {
  id: number;
  username: string;
  password: string;
  correoElectronico: string;
  telefono?: string;
  rolId: number;
  foto?: string;
  alumnoId?: number;
  maestroId?: number;
  habilitado: boolean;
  borradoLogico?: Date;
  usuarioRegistroId?: number;
  usuarioModificacionId?: number;
  fechaRegistro: Date;
  fechaModificacion?: Date;
}
