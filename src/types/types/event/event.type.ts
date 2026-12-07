import {
  EventResponse,
  ScheduleResponse,
} from '../../responses/event/data.response';
import { PaginationData } from '../base/base.type';

export interface FetchEventsResponse {
  pagination: PaginationData;
  results: EventResponse[];
}

export interface EventPostCardProps {
  id: string;
  title: string;
  slug: string;
  description: string;
  date: string;
  author: string;
  image: string;
  href?: string;
}

export interface ScheduleFiltes {
  month: string;
  day: string;
  year: string;
}

export interface FetchSchedulesResponse {
  count: number;
  filters: ScheduleFiltes;
  results: ScheduleResponse[];
}
