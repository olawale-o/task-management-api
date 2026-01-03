export class MessageResponse {
  constructor(message: string) {
    this.message = message;
  }
  readonly message: string;
}
export class IdResponse {
  constructor(taskId: string) {
    this.taskId = taskId;
  }
  readonly taskId: string;
}
