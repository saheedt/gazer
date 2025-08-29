import { describe, it, expect } from 'vitest';
import {
  createApiError,
  transformApiError,
  handleCommonErrors,
  shouldRetryError,
} from './errorHandling';
import { API_ERROR_TYPES } from '@/constants';

describe('Error Handling Utilities', () => {
  describe('createApiError', () => {
    it('should create an ApiError with message only', () => {
      const error = createApiError('Test error message');

      expect(error).toBeInstanceOf(Error);
      expect(error.message).toBe('Test error message');
      expect(error.status).toBeUndefined();
      expect(error.code).toBeUndefined();
    });

    it('should create an ApiError with message and status', () => {
      const error = createApiError('Not found', 404);

      expect(error.message).toBe('Not found');
      expect(error.status).toBe(404);
      expect(error.code).toBeUndefined();
    });

    it('should create an ApiError with all properties', () => {
      const error = createApiError(
        'Rate limited',
        403,
        API_ERROR_TYPES.RATE_LIMIT
      );

      expect(error.message).toBe('Rate limited');
      expect(error.status).toBe(403);
      expect(error.code).toBe(API_ERROR_TYPES.RATE_LIMIT);
    });
  });

  describe('transformApiError', () => {
    it('should transform 403 response to rate limit error', () => {
      const mockResponse = {
        status: 403,
        statusText: 'Forbidden',
      } as Response;

      const error = transformApiError(mockResponse);

      expect(error.status).toBe(403);
      expect(error.code).toBe(API_ERROR_TYPES.RATE_LIMIT);
      expect(error.message).toBe(
        'API rate limit exceeded. Please try again later.'
      );
    });

    it('should transform 404 response to not found error', () => {
      const mockResponse = {
        status: 404,
        statusText: 'Not Found',
      } as Response;

      const error = transformApiError(mockResponse);

      expect(error.status).toBe(404);
      expect(error.code).toBe(API_ERROR_TYPES.NOT_FOUND);
      expect(error.message).toBe('Resource not found');
    });

    it('should transform 422 response to validation error', () => {
      const mockResponse = {
        status: 422,
        statusText: 'Unprocessable Entity',
      } as Response;

      const error = transformApiError(mockResponse);

      expect(error.status).toBe(422);
      expect(error.code).toBe(API_ERROR_TYPES.VALIDATION_ERROR);
      expect(error.message).toBe('Invalid request parameters');
    });

    it('should transform 500 response to server error', () => {
      const mockResponse = {
        status: 500,
        statusText: 'Internal Server Error',
      } as Response;

      const error = transformApiError(mockResponse);

      expect(error.status).toBe(500);
      expect(error.code).toBe(API_ERROR_TYPES.SERVER_ERROR);
      expect(error.message).toBe('Service is temporarily unavailable');
    });

    it('should transform 502 response to server error', () => {
      const mockResponse = {
        status: 502,
        statusText: 'Bad Gateway',
      } as Response;

      const error = transformApiError(mockResponse);

      expect(error.status).toBe(502);
      expect(error.code).toBe(API_ERROR_TYPES.SERVER_ERROR);
      expect(error.message).toBe('Service is temporarily unavailable');
    });

    it('should transform 503 response to server error', () => {
      const mockResponse = {
        status: 503,
        statusText: 'Service Unavailable',
      } as Response;

      const error = transformApiError(mockResponse);

      expect(error.status).toBe(503);
      expect(error.code).toBe(API_ERROR_TYPES.SERVER_ERROR);
      expect(error.message).toBe('Service is temporarily unavailable');
    });

    it('should handle unknown status codes', () => {
      const mockResponse = {
        status: 418,
        statusText: "I'm a teapot",
      } as Response;

      const error = transformApiError(mockResponse);

      expect(error.status).toBe(418);
      expect(error.code).toBe(API_ERROR_TYPES.UNKNOWN_ERROR);
      expect(error.message).toBe("HTTP 418: I'm a teapot");
    });
  });

  describe('handleCommonErrors', () => {
    it('should return existing ApiError unchanged', () => {
      const originalError = createApiError(
        'Original error',
        404,
        API_ERROR_TYPES.NOT_FOUND
      );

      const result = handleCommonErrors(originalError);

      expect(result).toBe(originalError);
    });

    it('should handle network errors', () => {
      const networkError = new TypeError('Failed to fetch');

      const result = handleCommonErrors(networkError);

      expect(result.code).toBe(API_ERROR_TYPES.NETWORK_ERROR);
      expect(result.message).toBe(
        'Network error. Please check your internet connection.'
      );
      expect(result.status).toBeUndefined();
    });

    it('should handle ZodError as validation error', () => {
      const zodError = new Error('Invalid data');
      zodError.name = 'ZodError';

      const result = handleCommonErrors(zodError);

      expect(result.code).toBe(API_ERROR_TYPES.VALIDATION_ERROR);
      expect(result.message).toBe('Invalid response format from server');
    });

    it('should handle generic Error objects', () => {
      const genericError = new Error('Something went wrong');

      const result = handleCommonErrors(genericError);

      expect(result.code).toBe(API_ERROR_TYPES.UNKNOWN_ERROR);
      expect(result.message).toBe('Something went wrong');
    });

    it('should handle Error objects without message', () => {
      const errorWithoutMessage = new Error();

      const result = handleCommonErrors(errorWithoutMessage);

      expect(result.code).toBe(API_ERROR_TYPES.UNKNOWN_ERROR);
      expect(result.message).toBe('An unexpected error occurred');
    });

    it('should handle non-Error objects', () => {
      const nonErrorObject = { someProperty: 'value' };

      const result = handleCommonErrors(nonErrorObject);

      expect(result.code).toBe(API_ERROR_TYPES.UNKNOWN_ERROR);
      expect(result.message).toBe('An unexpected error occurred');
    });

    it('should handle null and undefined', () => {
      expect(handleCommonErrors(null).message).toBe(
        'An unexpected error occurred'
      );
      expect(handleCommonErrors(undefined).message).toBe(
        'An unexpected error occurred'
      );
    });
  });

  describe('shouldRetryError', () => {
    it('should return false for 4xx client errors', () => {
      const clientErrors = [400, 401, 403, 404, 422, 429];

      clientErrors.forEach(status => {
        const error = createApiError('Client error', status);
        expect(shouldRetryError(error)).toBe(false);
      });
    });

    it('should return true for 5xx server errors', () => {
      const serverErrors = [500, 502, 503, 504];

      serverErrors.forEach(status => {
        const error = createApiError('Server error', status);
        expect(shouldRetryError(error)).toBe(true);
      });
    });

    it('should return true for network errors', () => {
      const networkError = createApiError(
        'Network error',
        undefined,
        API_ERROR_TYPES.NETWORK_ERROR
      );
      expect(shouldRetryError(networkError)).toBe(true);
    });

    it('should return true for errors without status', () => {
      const genericError = new Error('Generic error');
      expect(shouldRetryError(genericError)).toBe(true);
    });

    it('should return true for non-error objects', () => {
      expect(shouldRetryError('string error')).toBe(true);
      expect(shouldRetryError(null)).toBe(true);
      expect(shouldRetryError(undefined)).toBe(true);
    });
  });
});
