import { DonationResponse } from '../../responses/donation/data.response';
import { PaginationData } from '../base/base.type';

export interface FetchDonationsResponse {
  pagination: PaginationData;
  results: DonationResponse[];
}
