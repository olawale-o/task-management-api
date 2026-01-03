import { PaginatedResponseDto } from 'src/lib/api/paginated.response.dto';
import { ResponseCore } from 'src/lib/api/response.core';

export class TaskResponseDto extends ResponseCore {
  id: string;

  title: string;

  description: string | null;

  status: string;

  dueDate?: Date;
}

export class TaskPaginatedResponseDto extends PaginatedResponseDto<TaskResponseDto> {
  data: readonly TaskResponseDto[];
}
