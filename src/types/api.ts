/* API types */

/**
 * Generic API response structure.
 */
export interface ApiResponse<T> {
  success: boolean;
  data?: T;
  error?: ApiError;
}

/**
 * Represents an API error.
 */
export interface ApiError {
  code: string;
  message: string;
  details?: string;
}
