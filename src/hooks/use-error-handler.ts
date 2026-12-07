import { getErrorMessage, isSuccess, type ErrorCode } from '@/src/utils';
import { useCallback } from 'react';
import { toast } from 'sonner';

interface ErrorResponse {
  code: ErrorCode;
  message?: string;
  success: boolean;
}

/**
 * Custom hook to handle API error responses
 * Automatically shows Vietnamese error messages based on error codes
 */
export const useErrorHandler = () => {
  /**
   * Handle error response from backend
   * @param error - Error response from API
   * @param customMessages - Optional custom messages for specific error codes
   */
  const handleError = useCallback(
    (
      error: ErrorResponse | unknown,
      customMessages?: Partial<Record<ErrorCode, string>>
    ) => {
      // Check if error is an AxiosError with response data
      let errorData = error as any;
      if (
        error &&
        typeof error === 'object' &&
        'response' in error &&
        (error as any).response?.data
      ) {
        errorData = (error as any).response.data;
      }

      // Check if error matches ErrorResponse structure
      if (
        errorData &&
        typeof errorData === 'object' &&
        'code' in errorData
      ) {
        const errorResponse = errorData as ErrorResponse;
        const { code } = errorResponse;

        // Don't show toast for success codes
        if (isSuccess(code)) {
          return;
        }

        // Use custom message if provided, otherwise use default
        const message =
          customMessages?.[code] ||
          getErrorMessage(code) ||
          errorResponse.message;

        toast.error(message);
        return;
      }

      if (
        errorData &&
        typeof errorData === 'object' &&
        'message' in errorData &&
        typeof errorData.message === 'string'
      ) {
        toast.error(errorData.message);
        return;
      }

      if (error instanceof Error && error.message) {
        toast.error(error.message);
        return;
      }

      // Fallback for unknown error format
      toast.error('Đã xảy ra lỗi không xác định');
    },
    []
  );

  /**
   * Handle success response from backend
   * @param response - Success response from API
   * @param successMessage - Optional custom success message
   */
  const handleSuccess = useCallback(
    (response: ErrorResponse, successMessage?: string) => {
      console.log('[DEBUG] handleSuccess called with:', response);

      // Check if response has code field
      if (!response || typeof response !== 'object' || !('code' in response)) {
        console.warn('[WARNING] Response missing code field in handleSuccess');
        toast.error('Đã xảy ra lỗi không xác định');
        return;
      }

      if (isSuccess(response.code)) {
        toast.success(successMessage || getErrorMessage(response.code));
      } else {
        // If code is not success, treat as error
        console.warn('[WARNING] Response code is not success:', response.code);
        toast.error(getErrorMessage(response.code));
      }
    },
    []
  );

  return {
    handleError,
    handleSuccess,
  };
};
