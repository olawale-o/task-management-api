import {
  Get,
  Param,
  Controller,
  NotFoundException as NotFoundHttpException,
  UseGuards,
} from '@nestjs/common';
import { FindTaskService } from './find-task.service';
import { routesV1 } from 'src/configs/api.route';
import { TaskNotExistsException } from '../../task.error';
import { JwtAuthGuard } from 'src/jwt.guard';

@UseGuards(JwtAuthGuard)
@Controller(routesV1.tasks.root)
export class FindTaskController {
  constructor(private readonly taskService: FindTaskService) {}

  @Get(':id')
  async get(@Param('id') id: string) {
    try {
      const task = await this.taskService.execute(id);
      return {
        title: task.title,
        taskId: task.taskId,
        dueDate: task.dueDate,
        status: task.status,
      };
    } catch (e) {
      if (e instanceof TaskNotExistsException) {
        throw new NotFoundHttpException(e.message);
      }
      throw e;
    }
  }
}
