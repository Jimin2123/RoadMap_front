import { useEffect, useRef } from 'react';
import { useAppDispatch } from '../store/hooks';
import { initializeAuth } from './useAuth';
import { getMember } from './userUser';
import { getAccessToken } from '../utils/tokenManager';
import { logout, setInitializeRejected } from '../store/slices/authSlice';
import { SESSION_EXPIRED_EVENT } from '../utils/axiosInstance';

const useInitializeSession = () => {
  const dispatch = useAppDispatch();
  const initialized = useRef(false);

  // 사용 중 세션이 만료되면 로그인 상태를 해제합니다.
  useEffect(() => {
    const handleSessionExpired = () => dispatch(logout());
    window.addEventListener(SESSION_EXPIRED_EVENT, handleSessionExpired);
    return () => window.removeEventListener(SESSION_EXPIRED_EVENT, handleSessionExpired);
  }, [dispatch]);

  useEffect(() => {
    // 세션 스토리지에 토큰이 없으면 초기화를 rejected 상태로 설정
    if (!getAccessToken()) {
      dispatch(setInitializeRejected());
      return;
    }

    // StrictMode로 인한 중복 실행 방지
    if (initialized.current) {
      return;
    }
    initialized.current = true;

    const init = async () => {
      try {
        // 1. 먼저 토큰 갱신을 시도하고, 성공하면 accessToken을 반환받습니다.
        const accessToken = await dispatch(initializeAuth()).unwrap();

        // 2. 토큰 갱신이 성공했을 경우에만 사용자 정보를 가져옵니다.
        if (accessToken) {
          await dispatch(getMember()).unwrap();
        }
      } catch (err) {
        // initializeAuth 실패(세션 만료) 시에는 axios 인터셉터가 로그아웃을 처리하므로
        // 여기서는 별도 처리가 필요 없습니다.
        console.warn('Session could not be initialized.', err);
      }
    };

    init();
  }, [dispatch]); // 의존성 배열에서 isAuthenticated를 제거하여 한 번만 실행
};

export default useInitializeSession;
