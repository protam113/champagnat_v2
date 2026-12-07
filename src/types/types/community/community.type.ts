import {
  CommunityMemberResponse,
  CommunityPositionResponse,
  CommunityResponse,
} from '../../responses/commuinity/data.response';
import { PaginationData } from '../base/base.type';

export interface FetchCommunitiesResponse {
  pagination: PaginationData;
  results: CommunityResponse[];
}

export interface FetchCommunityPositionsResponse {
  pagination: PaginationData;
  results: CommunityPositionResponse[];
}
export interface FetchCommunityMembersResponse {
  pagination: PaginationData;
  results: CommunityMemberResponse[];
}
