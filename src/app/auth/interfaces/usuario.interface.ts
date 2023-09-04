export interface Usuario {
  id:              number;
  username:        string;
  perfilId:        number;
  alumnoAsesorId:  null | number;
  maestroAsesorId: null | number;
  fotoUrl:         null | string;
}
