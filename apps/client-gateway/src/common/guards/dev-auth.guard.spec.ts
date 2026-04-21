import { DevAuthGuard } from './dev-auth.guard';
import { ExecutionContext, UnauthorizedException } from '@nestjs/common';
import { Reflector } from '@nestjs/core';

const makeCtx = (
  headers: Record<string, string>,
  isPublic = false,
): ExecutionContext => {
  const request: Record<string, unknown> = { headers };
  return {
    switchToHttp: () => ({ getRequest: () => request }),
    getHandler: () => ({}),
    getClass: () => ({}),
    __request: request,
  } as unknown as ExecutionContext;
};

describe('DevAuthGuard', () => {
  let guard: DevAuthGuard;
  let reflector: jest.Mocked<Reflector>;

  beforeEach(() => {
    reflector = { getAllAndOverride: jest.fn().mockReturnValue(false) } as any;
    guard = new DevAuthGuard(reflector);
  });

  it('sets request.user and returns true when both headers are present', () => {
    const request: Record<string, unknown> = {
      headers: { 'x-dev-user-id': 'user-123', 'x-dev-user-role': 'admin' },
    };
    const ctx = {
      switchToHttp: () => ({ getRequest: () => request }),
      getHandler: () => ({}),
      getClass: () => ({}),
    } as unknown as ExecutionContext;

    const result = guard.canActivate(ctx);

    expect(result).toBe(true);
    expect(request['user']).toEqual({ uid: 'user-123', role: 'admin' });
  });

  it('throws UnauthorizedException when x-dev-user-id is missing', () => {
    const ctx = makeCtx({ 'x-dev-user-role': 'admin' });
    expect(() => guard.canActivate(ctx)).toThrow(UnauthorizedException);
  });

  it('throws UnauthorizedException when x-dev-user-role is missing', () => {
    const ctx = makeCtx({ 'x-dev-user-id': 'user-123' });
    expect(() => guard.canActivate(ctx)).toThrow(UnauthorizedException);
  });

  it('throws UnauthorizedException when both headers are missing', () => {
    const ctx = makeCtx({});
    expect(() => guard.canActivate(ctx)).toThrow(UnauthorizedException);
  });

  it('returns true without checking headers when route is @Public()', () => {
    reflector.getAllAndOverride.mockReturnValue(true);
    const ctx = makeCtx({});
    expect(guard.canActivate(ctx)).toBe(true);
  });
});
