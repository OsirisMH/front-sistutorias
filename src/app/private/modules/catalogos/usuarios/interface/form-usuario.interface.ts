export interface FormUsuarioInterface {
  username: string;
  password: string;
  confirmarPassword: string;
  perfilId: string;
  habilitado: number;
};

export interface BaseUsuarioResponseInterface {
  ok: boolean;
};

export type PostUsuarioInterface = Omit<FormUsuarioInterface, "confirmarPassword">;

