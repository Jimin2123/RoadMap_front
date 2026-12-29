import axios, { AxiosError, AxiosInstance, InternalAxiosRequestConfig } from 'axios';
import { clearAccessToken, getAccessToken, setAccessToken } from './tokenManager';
import { refreshTokenService } from '../services/authService';

const axiosInstance: AxiosInstance = axios.create({
  baseURL: import.meta.env.VITE_BACKEND_BASE_URL ?? '/api',
  timeout: 60_000, // 1분
  withCredentials: true,
});

// 세션이 완전히 만료됐음을 앱에 알리는 이벤트 (store를 직접 import하면 순환 참조가 생김)
export const SESSION_EXPIRED_EVENT = 'auth:session-expired';

// 동시에 여러 요청이 401을 받아도 토큰 갱신은 한 번만 실행하고 결과를 공유합니다.
let refreshPromise: Promise<void> | null = null;

const refreshAccessTokenOnce = (): Promise<void> => {
  refreshPromise ??= refreshTokenService()
    .then((newToken) => {
      if (!newToken) throw new Error('Refresh returned empty token');
      setAccessToken(newToken);
    })
    .catch((err) => {
      // 서버가 갱신을 거부한 경우에만 세션을 정리합니다. (일시적인 네트워크 오류로 로그아웃되지 않도록)
      if (axios.isAxiosError(err) && err.response?.status === 401) {
        clearAccessToken();
        window.dispatchEvent(new Event(SESSION_EXPIRED_EVENT));
      }
      throw err;
    })
    .finally(() => {
      refreshPromise = null;
    });
  return refreshPromise;
};

// 이 요청들의 401은 토큰 만료가 아니므로 갱신하지 않습니다. refreshToken을 갱신 대상에 넣으면 자기 자신을 기다리며 멈춥니다.
const NO_REFRESH_URLS = ['/auth/login', '/auth/refreshToken'];

// Request Interceptor
axiosInstance.interceptors.request.use((config) => {
  const token = getAccessToken();
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

// Response Interceptor
axiosInstance.interceptors.response.use(
  (res) => res,
  async (error: AxiosError) => {
    const { response, config } = error;
    const original = config as (InternalAxiosRequestConfig & { _retry?: boolean }) | undefined;

    const canRefresh = original && !original._retry && !NO_REFRESH_URLS.some((url) => original.url?.includes(url));
    if (response?.status === 401 && canRefresh) {
      original._retry = true;
      await refreshAccessTokenOnce();
      return axiosInstance(original); // 새 토큰은 Request Interceptor가 붙임
    }

    // 기타 에러 처리
    if (response?.status === 403) {
      console.error('403 Forbidden', response.data);
    }

    return Promise.reject(error);
  }
);

export default axiosInstance;
