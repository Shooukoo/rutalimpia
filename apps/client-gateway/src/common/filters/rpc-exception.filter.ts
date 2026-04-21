import { ArgumentsHost, Catch, ExceptionFilter, HttpException, HttpStatus } from '@nestjs/common';
import { Response } from 'express';

@Catch()
export class RpcExceptionFilter implements ExceptionFilter {
  catch(exception: unknown, host: ArgumentsHost) {
    if (host.getType() !== 'http') return;

    const ctx = host.switchToHttp();
    const response = ctx.getResponse<Response>();

    if (exception instanceof HttpException) {
      return response.status(exception.getStatus()).json(exception.getResponse());
    }

    if (exception && typeof exception === 'object') {
      const err = exception as Record<string, unknown>;
      const status = (err['statusCode'] ?? err['status'] ?? HttpStatus.INTERNAL_SERVER_ERROR) as number;
      const message = (err['message'] ?? 'Internal server error') as string;
      return response.status(status).json({ statusCode: status, message });
    }

    response.status(HttpStatus.INTERNAL_SERVER_ERROR).json({ statusCode: 500, message: 'Internal server error' });
  }
}
