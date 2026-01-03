import { Body, Controller, Post, UseGuards } from '@nestjs/common';
import { randomUUID } from 'node:crypto';
import { routesV1 } from 'src/configs/api.route';
import { CreateTaskRequestDto } from './create-task.request.dto';
import { CreateTaskService } from './create-task.service';
import { TaskModel } from '../../model';
import { JwtAuthGuard } from 'src/jwt.guard';

@UseGuards(JwtAuthGuard)
@Controller(routesV1.tasks.root)
export class CreateTaskController {
  constructor(private readonly taskService: CreateTaskService) {}
  @Post()
  async create(@Body() createTaskDto: CreateTaskRequestDto[]): Promise<string> {
    try {
      const tasks = createTaskDto.map((taskDto) =>
        TaskModel.create({
          taskId: randomUUID(),
          createdAt: new Date().toISOString(),
          updatedAt: new Date().toISOString(),
          ...taskDto,
        }),
      );

      await this.taskService.execute(tasks);
      return 'Task(s) created';
    } catch (e) {
      console.log('Task Controller', e);
      throw e;
    }
  }
}
