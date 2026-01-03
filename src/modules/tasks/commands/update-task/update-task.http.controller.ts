import {
  BadRequestException as BadRequestHttpException,
  Body,
  Controller,
  NotFoundException as NotFoundHttpException,
  Param,
  Put,
  UseGuards,
} from '@nestjs/common';
import { routesV1 } from 'src/configs/api.route';
import { UpdateTaskRequestDto } from './update-task.request.dto';
import { UpdateTaskService } from './update-task.service';
import {
  TaskCompletedException,
  TaskNotExistsException,
} from '../../task.error';
import { JwtAuthGuard } from 'src/jwt.guard';

@UseGuards(JwtAuthGuard)
@Controller(routesV1.tasks.root)
export class UpdateTaskController {
  constructor(private readonly taskService: UpdateTaskService) {}
  @Put(':id')
  async create(
    @Param('id') id: string,
    @Body() updateTaskDto: UpdateTaskRequestDto,
  ): Promise<string> {
    try {
      await this.taskService.execute(id, updateTaskDto, false);
      return 'Task updated successfully';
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
  @Put(':id/status')
  async updateStatus(
    @Param('id') id: string,
    @Body() updateTaskDto: UpdateTaskRequestDto,
  ): Promise<string> {
    try {
      await this.taskService.execute(id, updateTaskDto, true);
      return 'Task updated successfully';
    } catch (e) {
      console.log(e);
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
