import { useEffect } from 'react';
import { useAppDispatch, useAppSelector } from '../store/hooks';
import { fetchLatestDiagnosis } from '../store/slices/diagnosisSlice';

/** 새로고침 등으로 결과가 비어 있으면 서버에 저장된 마지막 진단 결과를 불러옵니다. */
export const useLatestDiagnosis = () => {
  const dispatch = useAppDispatch();
  const { status, latestStatus } = useAppSelector((state) => state.diagnosis);
  const needsFetch = status === 'idle' && latestStatus === 'idle';

  useEffect(() => {
    if (needsFetch) dispatch(fetchLatestDiagnosis());
  }, [needsFetch, dispatch]);

  return { isLoadingLatest: needsFetch || latestStatus === 'loading' };
};
