import { Injectable, Inject } from '@nestjs/common';
import { UpdateTaskRequestDto } from './update-task.request.dto';
import { TaskRepository } from '../../database/task.repository';
import { NotFoundException } from '../../../../lib/exception/exceptions';
import { TaskNotExistsException } from '../../task.error';

@Injectable()
export class UpdateTaskService {
  constructor(@Inject(TaskRepository) private taskRepo: TaskRepository) {}

  async execute(
    taskId: string,
    updateTaskDto: UpdateTaskRequestDto,
    status: boolean = false,
  ): Promise<void> {
    try {
      const foundTask = await this.taskRepo.findById(taskId);
      if (status) {
        foundTask.updateStatus(updateTaskDto.status);
      } else {
        foundTask.update({
          ...updateTaskDto,
          updatedAt: new Date().toISOString(),
        });
      }
      const filter = { taskId };

      const options = { new: true };

      await this.taskRepo.findAndUpdate(filter, foundTask, options);
    } catch (e) {
      if (e instanceof NotFoundException) {
        throw new TaskNotExistsException(e);
      }
      throw e;
    }
  }
}
