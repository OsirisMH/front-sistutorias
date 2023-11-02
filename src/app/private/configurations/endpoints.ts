import { ListadoQuery } from 'server.interface';

enum EndpointsEnum {
  auth = '/auth',
  usuarios = '/usuarios',
  maestros = '/maestros',
  alumnos = '/alumnos',
  materias = '/materias',
  escuela = '/escuela',
};

const base = (uri: string) => ({
  base:   () => `${uri}/`,
  listado: (query?: any) => `${uri}/listado?${new URLSearchParams(query)}`,
  porID:   (id?: number) => `${uri}/${id ? String(id) : ''}`,
});


export const authEndpoint = {
  iniciarSesion: () => `${EndpointsEnum.auth}/iniciar-sesion`,
  validarToken: () => `${EndpointsEnum.auth}/validar-token`,
  cerrarSesion: () => `${EndpointsEnum.auth}/cerrar-sesion`,
};

export const usuariosEndpoint = {
  ...base(EndpointsEnum.usuarios),
  personasDisponibles: () => `${EndpointsEnum.usuarios}/personas-disponibles`
}

export const maestrosEndpoint = {
  ...base(EndpointsEnum.maestros),
}

export const alumnosEndpoint = {
  ...base(EndpointsEnum.alumnos),
}

export const materiasEndpoint = {
  ...base(EndpointsEnum.materias),
}

export const escuelaEndpoint = {
  ...base(EndpointsEnum.escuela),
  carreras: () => `${EndpointsEnum.escuela}/carreras`,
  grupos: () => `${EndpointsEnum.escuela}/grupos-academicos`,
}
