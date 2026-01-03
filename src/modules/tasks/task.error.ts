import { ExceptionCore } from '../../lib/exception/exception.core';

export class TaskNotExistsException extends ExceptionCore {
  static readonly message = 'Task not found';

  public readonly code = 'TASK.NOT_FOUND';

  constructor(cause?: Error, metadata?: unknown) {
    super(TaskNotExistsException.message, cause, metadata);
  }
}
export class TaskCompletedException extends ExceptionCore {
  static readonly message = 'Task already completed. You cannot update it';

  public readonly code = 'TASK.COMPLETED';

  constructor(cause?: Error, metadata?: unknown) {
    super(TaskCompletedException.message, cause, metadata);
  }
}
