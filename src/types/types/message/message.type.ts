import { MessageResponse } from '../../responses/message/data.response';
import { PaginationData } from '../base/base.type';

export interface FetchMessagesResponse {
  pagination: PaginationData;
  results: MessageResponse[];
}

export interface PubPostCardProps {
  id: string;
  title: string;
  slug: string;
  content: string;
  date: string;
  author: string;
  image: string;
  href?: string;
}
