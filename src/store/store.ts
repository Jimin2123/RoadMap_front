import { combineReducers, configureStore, UnknownAction } from '@reduxjs/toolkit';
import authReducer, { logout } from './slices/authSlice';
import userReducer from './slices/userSlice';
import resumeReducer from './slices/resumeSlice';
import diagnosisReducer from './slices/diagnosisSlice';
import { login, logoutThunk } from '../hooks/useAuth';

const appReducer = combineReducers({
  auth: authReducer, // 인증 관련 리듀서
  user: userReducer, // 사용자 정보 관련 리듀서
  resume: resumeReducer, // 이력서 관련 리듀서
  diagnosis: diagnosisReducer, // 진단 관련 리듀서
});

const endsSession = (action: UnknownAction) =>
  logout.match(action) ||
  logoutThunk.fulfilled.match(action) ||
  logoutThunk.rejected.match(action) ||
  login.pending.match(action);

// 다음 사람이 앞사람의 정보를 보지 않도록, 세션이 끝나면 auth 외의 상태를 모두 비웁니다.
const rootReducer: typeof appReducer = (state, action) =>
  appReducer(state && endsSession(action) ? { auth: state.auth } : state, action);

export const store = configureStore({ reducer: rootReducer });

// Infer the `RootState` and `AppDispatch` types from the store itself
export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
