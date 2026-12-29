import axios from 'axios';

/** 서버가 보낸 오류 메시지를 꺼내고, 없으면 기본 문구를 반환합니다. */
export const getErrorMessage = (err: unknown, fallback: string): string => {
  if (!axios.isAxiosError<{ message?: string }>(err)) return fallback;
  return err.response?.data?.message || fallback;
};
