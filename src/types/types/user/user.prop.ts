import {
  LoginHistoryResponse,
  UserResponse,
} from '../../responses/auth/data.response';

export interface UserTableProps {
  users: UserResponse[];
  isLoading: boolean;
  isError: boolean;
  refreshKey?: string;
  onRefresh?: () => void;
}

export interface HistoryProps {
  histories: LoginHistoryResponse[];
  isLoading: boolean;
  isError: boolean;
}
