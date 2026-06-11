import { MOCK_API_DELAY } from '@/constants/app';

export class ApiError extends Error {
  constructor(
    message: string,
    public statusCode: number = 500,
  ) {
    super(message);
    this.name = 'ApiError';
  }
}

export async function simulateNetworkDelay(
  delay: number = MOCK_API_DELAY,
): Promise<void> {
  await new Promise((resolve) => setTimeout(resolve, delay));
}

export async function mockRequest<T>(
  data: T,
  options?: { delay?: number; shouldFail?: boolean },
): Promise<T> {
  await simulateNetworkDelay(options?.delay);

  if (options?.shouldFail) {
    throw new ApiError('Something went wrong. Please try again.', 500);
  }

  return data;
}
