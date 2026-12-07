import { PostResponse } from '../../responses/post/data.response';
import { PaginationData } from '../base/base.type';

export interface FetchPostsResponse {
  pagination: PaginationData;
  results: PostResponse[];
}
