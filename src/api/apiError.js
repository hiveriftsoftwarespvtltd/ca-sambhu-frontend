export class ApiError extends Error {
  constructor({ message, status = 0, code = 'UNKNOWN_ERROR', details = null, isCanceled = false }) {
    super(message);
    this.name = 'ApiError';
    this.status = status;
    this.code = code;
    this.details = details;
    this.isCanceled = isCanceled;
  }
}

export function normalizeApiError(error) {
  if (error?.name === 'CanceledError' || error?.code === 'ERR_CANCELED') {
    return new ApiError({
      message: 'Request was cancelled.',
      status: 0,
      code: 'CANCELED',
      isCanceled: true,
    });
  }

  if (error?.code === 'ECONNABORTED' || error?.message?.includes('timeout')) {
    return new ApiError({
      message: 'The request timed out. Please check your connection and try again.',
      status: 408,
      code: 'TIMEOUT',
    });
  }

  if (!error?.response) {
    return new ApiError({
      message: 'Unable to reach the server. Please verify the backend is running.',
      status: 0,
      code: 'NETWORK_ERROR',
    });
  }

  const { status, data } = error.response;
  let serverMessage = null;

  if (data && typeof data === 'object') {
    if (Array.isArray(data.message)) {
      serverMessage = data.message.join('. ');
    } else if (typeof data.message === 'string') {
      serverMessage = data.message;
    }
  }

  const fallbackByStatus = {
    400: 'Invalid request. Please check your input.',
    401: 'Your session has expired or credentials are invalid.',
    403: 'You do not have permission to perform this action.',
    404: 'The requested resource was not found.',
    409: 'A record with these details already exists.',
    422: 'Validation failed. Please review the form fields.',
    429: 'Too many requests. Please wait a moment and try again.',
    500: 'An unexpected server error occurred. Please try again later.',
    502: 'Service temporarily unavailable. Please try again shortly.',
    503: 'Service temporarily unavailable. Please try again shortly.',
    504: 'The server took too long to respond. Please try again.',
  };

  return new ApiError({
    message: serverMessage || fallbackByStatus[status] || 'An unexpected error occurred.',
    status,
    code: `HTTP_${status}`,
    details: data?.message ?? null,
  });
}
