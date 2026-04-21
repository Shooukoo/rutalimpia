import { HttpException } from '@nestjs/common';
import { Observable } from 'rxjs';
import { catchError, timeout } from 'rxjs/operators';
import { throwError } from 'rxjs';

export function nats<T>(obs: Observable<T>): Observable<T> {
  return obs.pipe(
    timeout(5000),
    catchError((err: Record<string, unknown>) =>
      throwError(() => new HttpException(
        (err?.['message'] as string) ?? 'Gateway error',
        (err?.['statusCode'] as number) ?? (err?.['status'] as number) ?? 500,
      ))
    ),
  );
}
