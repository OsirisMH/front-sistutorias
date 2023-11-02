export interface Maestro {
  id: number;
  nombre: string;
  apellido: string;
  correoElectronico?: string;
  telefono?: string;
  habilitado: boolean;
  usuarioRegistroId: number;
  usuarioModificacionId?: number;
  fechaRegistro: Date;
  fechaModificacion?: Date;
  borradoLogico?: Date;
}
