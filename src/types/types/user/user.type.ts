import {
  LoginHistoryResponse,
  UserResponse,
} from '../../responses/auth/data.response.js';
import { PaginationData } from '../base/base.type.js';

export interface FetchUserListResponse {
  pagination: PaginationData;
  results: UserResponse[];
}

export interface FetchLoginListResponse {
  pagination: PaginationData;
  results: LoginHistoryResponse[];
}
