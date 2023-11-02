export interface Alumno {
  id: number;
  numeroCuenta: string;
  nombre: string;
  apellido: string;
  grupoAcademicoId: number;
  carreraId: number;
  fechaIngreso: string;
  fechaCulminacion: string;
  telefono?: string;
  correoElectronico?: string;
  habilitado: boolean;
  usuarioRegistroId: number;
  usuarioModificacionId?: number;
  fechaRegistro: Date;
  fechaModificacion?: Date;
  borradoLogico?: Date;
}
