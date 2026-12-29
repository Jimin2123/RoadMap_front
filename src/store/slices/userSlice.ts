import { createSlice } from '@reduxjs/toolkit';
import { UserState } from '../../state/UserState';
import { getMember, signUp, updateProfile } from '../../hooks/userUser';

const initialState: UserState = {
  member: null,
  status: {
    signUp: 'idle',
    getMember: 'idle',
  },
  error: null,
};

const userSlice = createSlice({
  name: 'user',
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    // 회원가입 처리
    builder
      .addCase(signUp.pending, (state) => {
        state.status.signUp = 'pending';
        state.error = null;
      })
      .addCase(signUp.fulfilled, (state, action) => {
        state.status.signUp = 'fulfilled';
        state.member = action.payload; // 회원가입 후 사용자 정보 저장
        state.error = null; // 오류 초기화
      })
      .addCase(signUp.rejected, (state, action) => {
        state.status.signUp = 'rejected';
        state.error = action.payload as string; // 오류 메시지 저장
      });

    // 사용자 정보 조회 처리
    builder
      .addCase(getMember.pending, (state) => {
        state.status.getMember = 'pending';
        state.error = null;
      })
      .addCase(getMember.fulfilled, (state, action) => {
        state.status.getMember = 'fulfilled';
        state.member = action.payload; // 사용자 정보 저장
      })
      .addCase(getMember.rejected, (state, action) => {
        state.status.getMember = 'rejected';
        state.member = null; // 사용자 정보 초기화
        state.error = action.payload as string;
      })

      // 사용자 정보 수정 처리
      .addCase(updateProfile.pending, (state) => {
        state.status.getMember = 'pending';
        state.error = null;
      })
      .addCase(updateProfile.fulfilled, (state, action) => {
        state.status.getMember = 'fulfilled';
        if (state.member) {
          state.member.profile = action.payload;
          // 응답에는 전화번호와 주소가 없으므로, 저장한 값을 직접 반영합니다.
          // 빠뜨리면 화면이 예전 값으로 돌아가고 다음 저장 때 그 값이 덮어써집니다.
          const { phoneNumber, address } = action.meta.arg;
          if (phoneNumber !== undefined) state.member.phoneNumber = phoneNumber;
          if (address) state.member.address = { ...state.member.address, ...address };
        }
        alert('프로필이 저장되었습니다.');
      })
      .addCase(updateProfile.rejected, (state, action) => {
        state.status.getMember = 'rejected';
        state.error = action.payload as string;
        alert('저장에 실패했습니다.');
      });
  },
});

export default userSlice.reducer;
