import type { ApiError } from '@/types';
import { API_ERROR_TYPES } from '@/constants';

/**
 * Create a standardized API error with proper typing
 */
export const createApiError = (
  message: string,
  status?: number,
  code?: string
): ApiError => {
  const error = new Error(message) as ApiError;
  error.status = status;
  error.code = code;
  return error;
};

/**
 * Standardized error transformation for API responses
 */
export const transformApiError = (response: Response): ApiError => {
  let errorCode = API_ERROR_TYPES.UNKNOWN_ERROR as unknown as string;
  let errorMessage = 'Failed to fetch data';

  switch (response.status) {
    case 403:
      errorCode = API_ERROR_TYPES.RATE_LIMIT;
      errorMessage = 'API rate limit exceeded. Please try again later.';
      break;
    case 404:
      errorCode = API_ERROR_TYPES.NOT_FOUND;
      errorMessage = 'Resource not found';
      break;
    case 422:
      errorCode = API_ERROR_TYPES.VALIDATION_ERROR;
      errorMessage = 'Invalid request parameters';
      break;
    case 500:
    case 502:
    case 503:
      errorCode = API_ERROR_TYPES.SERVER_ERROR;
      errorMessage = 'Service is temporarily unavailable';
      break;
    default:
      errorMessage = `HTTP ${response.status}: ${response.statusText}`;
  }

  return createApiError(errorMessage, response.status, errorCode);
};

/**
 * Standardized error handling for network and validation errors
 */
export const handleCommonErrors = (error: unknown): ApiError => {
  if (error instanceof Error) {
    // If it's already our custom error, re-throw it
    if ('status' in error && 'code' in error) {
      return error as ApiError;
    }

    // Handle network errors
    if (error.name === 'TypeError' && error.message.includes('fetch')) {
      return createApiError(
        'Network error. Please check your internet connection.',
        undefined,
        API_ERROR_TYPES.NETWORK_ERROR
      );
    }

    // Handle validation errors
    if (error.name === 'ZodError') {
      return createApiError(
        'Invalid response format from server',
        undefined,
        API_ERROR_TYPES.VALIDATION_ERROR
      );
    }

    // Generic error fallback
    return createApiError(
      error.message || 'An unexpected error occurred',
      undefined,
      API_ERROR_TYPES.UNKNOWN_ERROR
    );
  }

  // Fallback for non-Error objects
  return createApiError(
    'An unexpected error occurred',
    undefined,
    API_ERROR_TYPES.UNKNOWN_ERROR
  );
};

/**
 * Check if an error should be retried based on its type
 */
export const shouldRetryError = (error: unknown): boolean => {
  if (error && typeof error === 'object' && 'status' in error) {
    const status = (error as ApiError).status;
    // Don't retry on client errors (4xx)
    if (status && status >= 400 && status < 500) {
      return false;
    }
  }

  return true;
};
