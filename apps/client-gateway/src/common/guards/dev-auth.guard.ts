import { CanActivate, ExecutionContext, Injectable, UnauthorizedException } from '@nestjs/common';
import { Reflector } from '@nestjs/core';
import { IS_PUBLIC_KEY } from '../decorators/public.decorator';

@Injectable()
export class DevAuthGuard implements CanActivate {
  constructor(private readonly reflector: Reflector) {}

  canActivate(context: ExecutionContext): boolean {
    const isPublic = this.reflector.getAllAndOverride<boolean>(IS_PUBLIC_KEY, [
      context.getHandler(),
      context.getClass(),
    ]);
    if (isPublic) return true;

    const request = context.switchToHttp().getRequest<{
      headers: Record<string, string>;
      user?: { uid: string; role: string };
    }>();

    const uid = request.headers['x-dev-user-id'];
    const role = request.headers['x-dev-user-role'];

    if (!uid || !role) {
      throw new UnauthorizedException(
        'Dev mode requires x-dev-user-id and x-dev-user-role headers',
      );
    }

    request.user = { uid, role };
    return true;
  }
}
