export interface Usuario {
  id: number;
  username: string;
  foto: null | string;
  telefono: string;
  correoElectronico: string;
  rol: Rol;
  alumno: Alumno | null;
  maestro: Maestro | null;
}

interface Rol {
  id: number;
  nombre: string;
}

interface Alumno {
  id: number;
  nombre: string;
  apellido: string;
};

interface Maestro {
  id: number;
  nombre: string;
  apellido: string;
};
