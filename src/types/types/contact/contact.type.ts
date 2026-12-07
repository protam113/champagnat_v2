import { ContactResponse } from '../../responses/contact/data.response';
import { PaginationData } from '../base/base.type';

export interface FetchContactsResponse {
  pagination: PaginationData;
  results: ContactResponse[];
}
