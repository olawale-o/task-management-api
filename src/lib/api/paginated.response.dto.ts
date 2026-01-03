import { Paginated } from '../ddd/paginated';

export abstract class PaginatedResponseDto<T> extends Paginated<T> {
  readonly count: number;

  readonly limit: number;

  readonly page: string;

  readonly data: readonly T[];

  constructor({
    count,
    limit,
    page,
    data,
  }: {
    count: number;
    limit: number;
    page: string;
    data: readonly T[];
  }) {
    super({ count, limit, page, data });
    this.count = count;
    this.limit = limit;
    this.page = page;
    this.data = data;
  }
}
