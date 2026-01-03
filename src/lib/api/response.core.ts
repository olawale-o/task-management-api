import { IdResponse } from './message.response.dto';

export interface CoreResponseProps {
  taskId: string;
  createdAt?: string;
  updatedAt?: string;
}

export class ResponseCore extends IdResponse {
  constructor(props: CoreResponseProps) {
    super(props.taskId);
    this.createdAt = new Date(props.createdAt!).toISOString();
    this.updatedAt = new Date(props.updatedAt!).toISOString();
  }

  readonly createdAt: string;

  readonly updatedAt: string;
}
