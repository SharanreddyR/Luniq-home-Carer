import type { ApiResponse } from '@/types';

import { ApiError, mockRequest } from './client';

export function createSuccessResponse<T>(data: T, message?: string): ApiResponse<T> {
  return { data, success: true, message };
}

export function createErrorResponse<T>(message: string, statusCode = 500): ApiResponse<T> {
  throw new ApiError(message, statusCode);
}

export async function withMockDelay<T>(
  data: T,
  options?: { delay?: number; shouldFail?: boolean },
): Promise<ApiResponse<T>> {
  const result = await mockRequest(data, options);
  return createSuccessResponse(result);
}
