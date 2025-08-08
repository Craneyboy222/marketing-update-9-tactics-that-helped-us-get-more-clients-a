/* Common types */

/**
 * Represents a paginated list response.
 */
export interface PaginatedResponse<T> {
  items: T[];
  totalCount: number;
  pageSize: number;
  currentPage: number;
}

/**
 * Represents a date range filter.
 */
export interface DateRange {
  startDate: Date;
  endDate: Date;
}
