import { Type } from 'class-transformer';
import {
  IsOptional,
  IsEnum,
  IsDate,
  IsNotEmpty,
  MinLength,
} from 'class-validator';
import { TaskStatus } from '../../task.types';

export class CreateTaskRequestDto {
  @MinLength(1)
  @IsNotEmpty()
  title: string;

  @IsOptional()
  description: string;

  @IsEnum(TaskStatus, {
    message:
      'Task status must be a valid value (pending, in_progress or completed)',
  })
  status: TaskStatus;

  @IsOptional()
  @Type(() => Date)
  @IsDate()
  dueDate: Date;
}
