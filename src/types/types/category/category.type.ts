import { CategoryResponse } from '../../responses/category/data.response';
import { PaginationData } from '../base/base.type';

export interface FetchCategoriesResponse {
  pagination: PaginationData;
  results: CategoryResponse[];
}
