export interface Asesor {
  alumnoId: number;
  horarioLunes?: any[];
  horarioMartes?: any[];
  horarioMiercoles?: any[];
  horarioJueves?: any[];
  horarioViernes?: any[];
  horarioSabado?: any[];
  horarioDomingo?: any[];
  habilitado: boolean;
  usuarioRegistroId: number;
  usuarioModificacionId?: number;
  fechaRegistro: Date;
  fechaModificacion?: Date;
  borradoLogico?: Date;
}
