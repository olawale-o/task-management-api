import { Type } from 'class-transformer';
import { IsString, IsOptional, IsEnum, IsDate } from 'class-validator';
import { TaskStatus } from '../../task.types';

export class UpdateTaskRequestDto {
  @IsString()
  title: string;

  @IsOptional()
  description: string;

  @IsEnum(TaskStatus, {
    message:
      'Task status must be a valid value (pending, in_progress or completed)',
  })
  status: TaskStatus;

  @Type(() => Date)
  @IsDate()
  dueDate: Date;

  @IsOptional()
  createdAt?: string;

  @IsOptional()
  updatedAt?: string;
}
