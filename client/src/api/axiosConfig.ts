import axios from 'axios';
import { env } from '../config/env';

export interface ApiEnvelope<T = unknown> {
  success: boolean;
  message?: string;
  data: T;
}

export const api = axios.create({
  baseURL: env.VITE_API_URL,
  timeout: 30000,
});

api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error)
);

api.interceptors.response.use(
  (response) => response.data,
  (error) => {
    const status = error.response?.status;
    const message =
      error.response?.data?.message || error.message || 'Something went wrong';

    if (status === 401 && window.location.pathname.startsWith('/admin')) {
      localStorage.removeItem('token');
      localStorage.removeItem('user');
      if (window.location.pathname !== '/admin/login') {
        window.location.href = '/admin/login';
      }
    } else if (
      status === 401 &&
      window.location.pathname.startsWith('/super-admin')
    ) {
      localStorage.removeItem('token');
      localStorage.removeItem('user');
      if (window.location.pathname !== '/super-admin/login') {
        window.location.href = '/super-admin/login';
      }
    }

    return Promise.reject({
      message,
      status,
      data: error.response?.data,
    });
  }
);

/** Unwraps `{ success, data }` returned by the axios response interceptor. */
export const unwrapData = <T>(promise: Promise<any>): Promise<T> =>
  promise.then((res: ApiEnvelope<T>) => res.data);

export default api;
