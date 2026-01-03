import { OrderBy, PaginatedQueryParams } from './paginated';

export abstract class QueryCore {}

export abstract class PaginatedQueryCore extends QueryCore {
  limit: number;
  // offset: number;
  orderBy: OrderBy;
  page: string;

  constructor(props: PaginatedParams<PaginatedQueryCore>) {
    super();
    this.limit = props.limit || 20;
    // this.offset = props.page ? props.page * this.limit : 0;
    this.page = props.page || '';
    this.orderBy = props.orderBy || { field: true, param: 'desc' };
  }
}

// Paginated query parameters
export type PaginatedParams<T> = Omit<
  T,
  'limit' | 'offset' | 'orderBy' | 'page'
> &
  Partial<Omit<PaginatedQueryParams, 'offset'>>;
