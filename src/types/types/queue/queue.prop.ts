import { QueueResponse } from '../../responses/queue/data.response';

export interface QueueTableProps {
  queues: QueueResponse[];
  isLoading: boolean;
  isError: boolean;
  refreshKey: () => void;
}
