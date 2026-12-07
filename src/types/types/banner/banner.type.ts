import { BannerResponse } from '../../responses/about/data.response';
import { PaginationData } from '../base/base.type';

export interface FetchBannersResponse {
  pagination: PaginationData;
  results: BannerResponse[];
}
