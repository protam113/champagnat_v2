import { CommentResponse } from '../../responses/comment/data.response';
import { PaginationData } from '../base/base.type';

export interface FetchCommentsResponse {
  pagination: PaginationData;
  results: CommentResponse[];
}
