import { PaginatedParams, PaginatedQueryCore } from 'src/lib/ddd/query.core';
import { TaskRepository } from '../../database/task.repository';
import { Paginated } from 'src/lib/ddd/paginated';
import { Inject } from '@nestjs/common';

export class FindTaskQuery extends PaginatedQueryCore {
  readonly status?: string;

  constructor(props: PaginatedParams<FindTaskQuery>) {
    super(props);
    this.status = props.status;
  }
}

export class TaskService {
  constructor(@Inject(TaskRepository) private taskRepo: TaskRepository) {}

  async execute(query: FindTaskQuery) {
    const records = await this.taskRepo.findAll(query);

    return new Paginated({
      data: records,
      count: records.length,
      limit: query.limit,
      page:
        records.length >= query.limit
          ? records[records.length - 1].id!
          : query.page,
    });
  }
}
