import { DevAuthGuard } from './dev-auth.guard';
import { ExecutionContext, UnauthorizedException } from '@nestjs/common';
import { Reflector } from '@nestjs/core';

const makeCtx = (headers: Record<string, string>): { ctx: ExecutionContext; request: Record<string, unknown> } => {
  const request: Record<string, unknown> = { headers };
  const ctx = {
    switchToHttp: () => ({ getRequest: () => request }),
    getHandler: () => ({}),
    getClass: () => ({}),
  } as unknown as ExecutionContext;
  return { ctx, request };
};

describe('DevAuthGuard', () => {
  let guard: DevAuthGuard;
  let reflector: jest.Mocked<Reflector>;

  beforeEach(() => {
    reflector = { getAllAndOverride: jest.fn().mockReturnValue(false) } as unknown as jest.Mocked<Reflector>;
    guard = new DevAuthGuard(reflector);
  });

  it('sets request.user and returns true when both headers are present', () => {
    const { ctx, request } = makeCtx({ 'x-dev-user-id': 'user-123', 'x-dev-user-role': 'admin' });

    const result = guard.canActivate(ctx);

    expect(result).toBe(true);
    expect(request['user']).toEqual({ uid: 'user-123', role: 'admin' });
  });

  it('throws UnauthorizedException when x-dev-user-id is missing', () => {
    const { ctx } = makeCtx({ 'x-dev-user-role': 'admin' });
    expect(() => guard.canActivate(ctx)).toThrow(UnauthorizedException);
  });

  it('throws UnauthorizedException when x-dev-user-role is missing', () => {
    const { ctx } = makeCtx({ 'x-dev-user-id': 'user-123' });
    expect(() => guard.canActivate(ctx)).toThrow(UnauthorizedException);
  });

  it('throws UnauthorizedException when both headers are missing', () => {
    const { ctx } = makeCtx({});
    expect(() => guard.canActivate(ctx)).toThrow(UnauthorizedException);
  });

  it('throws UnauthorizedException when x-dev-user-id is an empty string', () => {
    const { ctx } = makeCtx({ 'x-dev-user-id': '', 'x-dev-user-role': 'admin' });
    expect(() => guard.canActivate(ctx)).toThrow(UnauthorizedException);
  });

  it('returns true without checking headers when route is @Public()', () => {
    reflector.getAllAndOverride.mockReturnValue(true);
    const { ctx } = makeCtx({});
    expect(guard.canActivate(ctx)).toBe(true);
  });
});
