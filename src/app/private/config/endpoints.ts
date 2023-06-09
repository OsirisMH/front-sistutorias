export const authEndpoint = {
  endpoint: 'auth',
  iniciarSesion: () => `${authEndpoint.endpoint}/iniciar-sesion`,
  validarToken: () => `${authEndpoint.endpoint}/validar-token`,
  cerrarSesion: () => `${authEndpoint.endpoint}/cerrar-sesion`,
};