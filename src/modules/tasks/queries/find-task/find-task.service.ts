import { NotFoundException } from '../../../../lib/exception/exceptions';
import { Inject } from '@nestjs/common';
import { TaskRepository } from '../../database/task.repository';
import { TaskNotExistsException } from '../../task.error';
import { TaskModel } from '../../model';

export class FindTaskService {
  constructor(@Inject(TaskRepository) private taskRepo: TaskRepository) {}

  async execute(taskId: string): Promise<TaskModel> {
    try {
      const task = await this.taskRepo.findById(taskId);
      return task;
    } catch (e) {
      if (e instanceof NotFoundException) {
        throw new TaskNotExistsException(e);
      }
      throw e;
    }
  }
}
