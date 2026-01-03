import { Injectable, Inject } from '@nestjs/common';
import { TaskRepository } from '../../database/task.repository';
import { NotFoundException } from '../../../../lib/exception/exceptions';
import { TaskNotExistsException } from '../../task.error';

@Injectable()
export class DeleteTaskService {
  constructor(@Inject(TaskRepository) private taskRepo: TaskRepository) {}

  async execute(taskId: string) {
    try {
      const taskFound = await this.taskRepo.findById(taskId);
      taskFound.remove();
      await this.taskRepo.delete(taskFound.taskId);
    } catch (e) {
      if (e instanceof NotFoundException) {
        throw new TaskNotExistsException(e);
      }
      throw e;
    }
  }
}
