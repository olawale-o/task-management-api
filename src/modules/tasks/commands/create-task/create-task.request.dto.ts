import { Type } from 'class-transformer';
import {
  IsOptional,
  IsEnum,
  IsDate,
  IsNotEmpty,
  MinLength,
  IsArray,
  ValidateNested,
} from 'class-validator';
import { TaskStatus } from '../../task.types';

export class CreateTaskRequestDto {
  @MinLength(1)
  @IsNotEmpty()
  title: string;

  @IsOptional()
  description: string;

  @IsOptional()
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

export class BulkCreateTaskDto {
  @IsArray()
  @ValidateNested({ each: true })
  @Type(() => CreateTaskRequestDto)
  tasks: CreateTaskRequestDto[];
}
