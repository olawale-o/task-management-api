import { Injectable, Inject } from '@nestjs/common';
import { TaskRepository } from '../../database/task.repository';
import { TaskModel } from '../../model';

@Injectable()
export class CreateTaskService {
  constructor(@Inject(TaskRepository) private taskRepo: TaskRepository) {}

  async execute(tasks: TaskModel[]) {
    await this.taskRepo.create(tasks);
  }
}
