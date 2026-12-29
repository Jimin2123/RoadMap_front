import React, { useState } from 'react';
import Swal from 'sweetalert2';
import './AccountSettings.css';
import { useAppSelector } from '../../store/hooks';
import { RootState } from '../../state/store';
import { changePasswordService } from '../../services/userService';
import { endSession } from '../../utils/endSession';
import { getErrorMessage } from '../../utils/getErrorMessage';

const AccountSettings: React.FC = () => {
  const member = useAppSelector((state: RootState) => state.user.member);
  const [currentPassword, setCurrentPassword] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (newPassword.length < 8 || newPassword.length > 16) {
      Swal.fire({ icon: 'warning', title: '확인해주세요', text: '새 비밀번호는 8~16자여야 합니다.' });
      return;
    }
    if (newPassword !== confirmPassword) {
      Swal.fire({ icon: 'warning', title: '확인해주세요', text: '새 비밀번호가 서로 다릅니다.' });
      return;
    }

    setIsSubmitting(true);
    try {
      await changePasswordService(currentPassword, newPassword);
      await Swal.fire({
        icon: 'success',
        title: '비밀번호를 변경했습니다',
        text: '새 비밀번호로 다시 로그인해주세요.',
      });
      endSession('/login');
    } catch (err) {
      Swal.fire({ icon: 'error', title: '변경 실패', text: getErrorMessage(err, '비밀번호를 변경하지 못했습니다.') });
      setIsSubmitting(false);
    }
  };

  return (
    <div className="account-settings">
      <h2 className="account-settings-title">계정 설정</h2>
      <form onSubmit={handleSubmit}>
        <div className="form-group">
          <label>이메일 </label>
          <input type="email" placeholder="example@email.com" value={member?.email} disabled />
        </div>

        <div className="form-group">
          <label>현재 비밀번호 </label>
          <input
            type="password"
            placeholder="현재 비밀번호 입력"
            value={currentPassword}
            onChange={(e) => setCurrentPassword(e.target.value)}
            autoComplete="current-password"
            required
          />
        </div>

        <div className="form-group">
          <label>새 비밀번호</label>
          <input
            type="password"
            placeholder="새 비밀번호 입력 (8~16자)"
            value={newPassword}
            onChange={(e) => setNewPassword(e.target.value)}
            autoComplete="new-password"
            required
          />
        </div>

        <div className="form-group">
          <label>새 비밀번호 확인</label>
          <input
            type="password"
            placeholder="새 비밀번호 다시 입력"
            value={confirmPassword}
            onChange={(e) => setConfirmPassword(e.target.value)}
            autoComplete="new-password"
            required
          />
        </div>

        <button type="submit" className="save-btn" disabled={isSubmitting}>
          {isSubmitting ? '변경 중...' : '비밀번호 변경'}
        </button>
      </form>
    </div>
  );
};

export default AccountSettings;
