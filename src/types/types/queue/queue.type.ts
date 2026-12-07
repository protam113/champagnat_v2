import { QueueResponse } from '../../responses/queue/data.response';
import { PaginationData } from '../base/base.type';

export interface FetchQueueListResponse {
  pagination: PaginationData;
  results: QueueResponse[];
}
