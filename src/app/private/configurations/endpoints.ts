enum EndpointsEnum {
  auth = '/auth',
  usuarios = '/usuarios',
  maestros = '/maestros',
  alumnos = '/alumnos',
  materias = '/materias',
};

const base = (uri: string) => ({
  base:   () => `${uri}/`,
  listado: () => `${uri}/listado`,
  porID:   (id: string) => `${uri}/${id}`,
});


export const authEndpoint = {
  iniciarSesion: () => `${EndpointsEnum.auth}/iniciar-sesion`,
  validarToken: () => `${EndpointsEnum.auth}/validar-token`,
  cerrarSesion: () => `${EndpointsEnum.auth}/cerrar-sesion`,
};

export const usuariosEndpoint = {
  ...base(EndpointsEnum.usuarios),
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
