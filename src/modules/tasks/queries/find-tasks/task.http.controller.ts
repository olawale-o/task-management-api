import { Query, Body, Controller, Get, UseGuards } from '@nestjs/common';
import { FindTaskQuery, TaskService } from './task.service';
import { PaginatedQueryRequestDto } from 'src/lib/api/paginated-query.request.dto';
import { FindTaskRequestDto } from './task.request.dto';
import { TaskPaginatedResponseDto } from '../../dtos/task.paginated.response.dto';
import { ResponseCore } from 'src/lib/api/response.core';
import { routesV1 } from 'src/configs/api.route';
import { JwtAuthGuard } from 'src/jwt.guard';

@UseGuards(JwtAuthGuard)
@Controller(routesV1.tasks.root)
export class TaskController {
  constructor(private readonly taskService: TaskService) {}

  @Get()
  async findTasks(
    @Query() queryParams: PaginatedQueryRequestDto & FindTaskRequestDto,
  ): Promise<TaskPaginatedResponseDto> {
    const query = new FindTaskQuery({
      ...queryParams,
      limit: queryParams?.limit,
      page: queryParams?.page,
    });
    const paginated = await this.taskService.execute(query);
    return new TaskPaginatedResponseDto({
      ...paginated,
      data: paginated.data.map((task) => ({
        ...new ResponseCore(task),
        id: task.id!,
        title: task.title,
        description: task.description,
        status: task.status,
        dueDate: task.dueDate,
      })),
    });
  }
}
