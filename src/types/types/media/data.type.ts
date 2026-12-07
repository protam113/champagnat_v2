/**
 * ==========================
 *  @MEDIA
 * ==========================
 */

import {
  GalleryResponse,
  VideoResponse,
} from '../../responses/media/data.response';
import { PaginationData } from '../base/base.type';

export interface PresignItem {
  file_name: string;
  type?: 'image' | 'video';
}

export interface DeleteMedia {
  ids: string[];
}

export interface PresignResponse {
  created_at: string | Date;
  type?: string;
  expires_in: number;
  file_name: string;
  id: string;
  instructions: string;
  status: string;
  upload_url: string;
  url: string;
}

export interface SubmitMediaResponse {
  url: string;
  id: string;
  file_name: string;
  type?: string;
  status: string;
}

export interface FetchGalleryResponse {
  pagination: PaginationData;
  results: GalleryResponse[];
}

export interface FetchVideoResponse {
  pagination: PaginationData;
  results: VideoResponse[];
}
