import {
  Controller,
  Delete,
  NotFoundException as NotFoundHttpException,
  BadRequestException as BadRequestHttpException,
  Param,
  UseGuards,
} from '@nestjs/common';
import { routesV1 } from 'src/configs/api.route';
import { DeleteTaskService } from './delete-task.service';
import {
  TaskCompletedException,
  TaskNotExistsException,
} from '../../task.error';
import { JwtAuthGuard } from 'src/jwt.guard';

@UseGuards(JwtAuthGuard)
@Controller(routesV1.tasks.root)
export class DeleteTaskController {
  constructor(private readonly taskService: DeleteTaskService) {}
  @Delete(':id')
  async create(@Param('id') id: string): Promise<string> {
    try {
      await this.taskService.execute(id);
      return 'Task deleted successfully';
    } catch (e) {
      if (e instanceof TaskNotExistsException) {
        throw new NotFoundHttpException(e.message);
      }
      if (e instanceof TaskCompletedException) {
        throw new BadRequestHttpException(e.message);
      }
      throw e;
    }
  }
}
