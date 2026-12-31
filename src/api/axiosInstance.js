import axios from 'axios';
import config from '@/config/config';
import { normalizeApiError } from './apiError';

let getAuthToken = () => null;
let onUnauthorized = () => {};
let unauthorizedHandlingInProgress = false;

export function configureApiAuth({ tokenGetter, unauthorizedHandler }) {
  if (typeof tokenGetter === 'function') getAuthToken = tokenGetter;
  if (typeof unauthorizedHandler === 'function') onUnauthorized = unauthorizedHandler;
}

export const api = axios.create({
  baseURL: config.API_BASE_URL,
  timeout: config.API_TIMEOUT,
  headers: {
    Accept: 'application/json',
  },
});

api.interceptors.request.use(
  (reqConfig) => {
    const token = getAuthToken();
    if (token && !reqConfig.headers?.Authorization) {
      reqConfig.headers = reqConfig.headers || {};
      reqConfig.headers.Authorization = `Bearer ${token}`;
    }
    return reqConfig;
  },
  (error) => Promise.reject(normalizeApiError(error)),
);

api.interceptors.response.use(
  (response) => response,
  (error) => {
    const normalized = normalizeApiError(error);
    const requestUrl = error?.config?.url || '';
    const isLoginRequest = requestUrl.includes('/auth/login');

    if (normalized.status === 401 && !isLoginRequest && getAuthToken()) {
      if (!unauthorizedHandlingInProgress) {
        unauthorizedHandlingInProgress = true;
        try {
          onUnauthorized();
        } finally {
          setTimeout(() => {
            unauthorizedHandlingInProgress = false;
          }, 500);
        }
      }
    }

    return Promise.reject(normalized);
  },
);

export default api;
