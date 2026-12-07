import { ReactNode } from 'react';

export interface BaseResponse<T = any> {
  success: boolean;
  code: number;
  message: string;
  data: T;
}

/**
 * ==========================
 *  @FILTERS
 * ==========================
 */

export interface Filters {
  [key: string]: string | number | string[] | undefined;
}

/**
 * ==========================
 *  @PAGINATION
 * ==========================
 */

export interface PaginationData {
  limit: number;
  page_size: number;
  page: number;
  total: number;
}

/**
 * ==========================
 *  @CONTAINER
 * ==========================
 */

export interface ContainerProps {
  children: ReactNode; // Define the type for children
  className?: string;
  width?: string;
}
