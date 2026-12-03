import { createParamDecorator, ExecutionContext } from '@nestjs/common';
import { Rol } from '../usuarios/entities/usuario.entity.js';

// Lo que el AuthGuard guarda en request.usuario (el payload del JWT)
export interface UsuarioPayload {
  sub: number;
  email: string;
  rol: Rol;
}

// Reto sesión 6: @UsuarioActual() → todo el payload
//                @UsuarioActual('sub') → solo un campo
export const UsuarioActual = createParamDecorator(
  (campo: keyof UsuarioPayload | undefined, ctx: ExecutionContext) => {
    const usuario: UsuarioPayload = ctx.switchToHttp().getRequest().usuario;
    return campo ? usuario?.[campo] : usuario;
  },
);
