import { MessageResponse } from '../../responses/message/data.response';

export interface MessageTableProps {
  posts: MessageResponse[];
  isLoading: boolean;
  isError: boolean;
  refreshKey: () => void;
}
