import { clearAccessToken } from './tokenManager';

/**
 * 서버에서 세션이 이미 끝난 뒤(비밀번호 변경, 탈퇴) 호출합니다.
 * store에 남은 회원, 이력서, 진단 정보까지 지우려고 화면 이동 대신 페이지를 새로 불러옵니다.
 */
export const endSession = (redirectTo: string): void => {
  clearAccessToken();
  window.location.replace(redirectTo);
};
