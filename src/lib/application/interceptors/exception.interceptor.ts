/* eslint-disable @typescript-eslint/no-unsafe-return */
/* eslint-disable @typescript-eslint/no-unsafe-assignment */
/* eslint-disable @typescript-eslint/no-unsafe-member-access */
/* eslint-disable @typescript-eslint/no-unsafe-call */
import {
  BadRequestException,
  Logger,
  type CallHandler,
  type ExecutionContext,
  type NestInterceptor,
} from '@nestjs/common';
import { type Observable, throwError } from 'rxjs';
import { catchError } from 'rxjs/operators';
import { ApiErrorResponse } from 'src/lib/api/api-error.response';

export class ExceptionInterceptor implements NestInterceptor {
  private readonly logger: Logger = new Logger(ExceptionInterceptor.name);

  intercept(_context: ExecutionContext, next: CallHandler): Observable<any> {
    return next.handle().pipe(
      catchError((err) => {
        // Logging for debugging purposes
        if (err.status >= 400 && err.status < 500) {
          this.logger.debug(` ${err.message}`);
          const isClassValidatorError =
            Array.isArray(err?.response?.message) &&
            typeof err?.response?.error === 'string' &&
            err.status === 400;
          // Transforming class-validator errors to a different format
          if (isClassValidatorError) {
            console.log('HELLO =======>');
            const newErr = this.badrequest(err);
            return throwError(() => newErr);
          }
        }

        return throwError(() => err);
      }),
    );
  }

  // intercept(_context: ExecutionContext, next: CallHandler): Observable<any> {
  //   return next.handle().pipe(
  //     catchError((err) => {
  //       // 1. Handle standard NestJS HttpExceptions (like ValidationPipe errors)
  //       const status = err?.status || err?.getStatus?.() || 500;
  //       const response = err?.response;
  //       console.log({ status });

  //       // 2. Handle Mongoose Validation Errors (The ones in your screenshot)
  //       if (err.name === 'ValidationError') {
  //         return throwError(() =>
  //           this.badrequest({
  //             status: 400,
  //             response: {
  //               error: 'Bad Request',
  //               message: Object.values(err.errors).map((e: any) => e.message),
  //             },
  //           }),
  //         );
  //       }

  //       // 3. Handle Class-Validator errors (via your logic)
  //       if (status === 400 && Array.isArray(response?.message)) {
  //         return throwError(() => this.badrequest(err));
  //       }

  //       return throwError(() => err);
  //     }),
  //   );
  // }

  private badrequest(err: any) {
    const newErr = new BadRequestException(
      new ApiErrorResponse({
        statusCode: err.status,
        message: 'Validation error',
        error: err?.response?.error,
        subErrors: err?.response?.message,
      }),
    );
    return newErr;
  }
}
