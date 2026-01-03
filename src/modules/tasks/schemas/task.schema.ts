import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import type { Document } from 'mongoose';
import { TaskStatus } from '../task.types';

export type TaskDocument = Task & Document;

@Schema()
export class Task {
  @Prop({ required: true })
  taskId: string;

  @Prop({ required: true })
  title: string;

  @Prop({ required: false })
  description: string;

  @Prop({ type: String, enum: Object.values(TaskStatus) })
  status: TaskStatus;

  @Prop({ type: Date, required: false })
  dueDate?: Date;

  @Prop()
  createdAt?: string;

  @Prop()
  updatedAt?: string;
}

export const TaskSchema = SchemaFactory.createForClass(Task);
