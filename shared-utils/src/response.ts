import type { ApiResponse } from '@task-manager/shared-types';

export function success<T>(data: T, message?: string): ApiResponse<T> {
  return { success: true, data, ...(message ? { message } : {}) };
}
