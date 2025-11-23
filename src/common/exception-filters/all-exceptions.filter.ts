import {
  ExceptionFilter,
  Catch,
  ArgumentsHost,
  HttpException,
  HttpStatus,
  Logger,
} from '@nestjs/common';
import { HttpAdapterHost } from '@nestjs/core';
import { IncomingMessage, ServerResponse } from 'http';
import { getErrorMeta } from '../utils/get-error-meta.util';

@Catch()
export class AllExceptionFilter implements ExceptionFilter {
  private readonly logger = new Logger(AllExceptionFilter.name);

  constructor(private readonly httpAdapterHost: HttpAdapterHost) {}

  catch(exception: unknown, host: ArgumentsHost): void {
    const { httpAdapter } = this.httpAdapterHost;
    const ctx = host.switchToHttp();

    const request = ctx.getRequest<IncomingMessage & { method: string }>();
    const response = ctx.getResponse<ServerResponse>();

    const status =
      exception instanceof HttpException
        ? exception.getStatus()
        : HttpStatus.INTERNAL_SERVER_ERROR;

    const message =
      exception instanceof HttpException
        ? this.extractMessage(exception.getResponse(), exception.message)
        : 'Internal server error';

    const { message: errMsg, stack } = getErrorMeta(exception);

    this.logger.error(
      `[${request.method} ${httpAdapter.getRequestUrl(request)}] ${errMsg}`,
      stack,
    );
    const path: string = httpAdapter.getRequestUrl(request) as string;

    const responseBody = {
      statusCode: status,
      message,
      timestamp: new Date().toISOString(),
      path,
    };

    httpAdapter.reply(response, responseBody, status);
  }

  private extractMessage(response: unknown, fallback: string): string {
    if (typeof response === 'string') return response;
    if (response && typeof response === 'object' && 'message' in response) {
      const msg = (response as { message: unknown }).message;
      return Array.isArray(msg) ? msg.join(', ') : String(msg);
    }
    return fallback;
  }
}
