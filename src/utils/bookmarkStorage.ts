import { JobRecommendationResponse } from '../types/interfaces/diagnosis/response/JobRecommendationResponse';

// 비회원 북마크 키. 회원별로 나누기 전에 저장된 북마크도 이 키에 있습니다.
const GUEST_KEY = 'bookmarked_jobs_details';
const keyOf = (memberId?: number) => (memberId ? `${GUEST_KEY}:${memberId}` : GUEST_KEY);

const read = (key: string): JobRecommendationResponse[] => {
  try {
    const saved = JSON.parse(localStorage.getItem(key) ?? '[]');
    return Array.isArray(saved) ? saved : [];
  } catch (error) {
    console.error('북마크를 읽지 못했습니다:', error);
    return [];
  }
};

export const saveBookmarks = (memberId: number | undefined, jobs: JobRecommendationResponse[]): void => {
  try {
    localStorage.setItem(keyOf(memberId), JSON.stringify(jobs));
  } catch (error) {
    console.error('북마크를 저장하지 못했습니다:', error);
  }
};

/** 비회원으로 저장한 북마크가 있으면 로그인한 회원에게 옮긴 뒤 돌려줍니다. */
export const loadBookmarks = (memberId?: number): JobRecommendationResponse[] => {
  const own = read(keyOf(memberId));
  if (!memberId) return own;

  const guest = read(GUEST_KEY);
  if (guest.length === 0) return own;

  const merged = [...own, ...guest.filter((job) => !own.some((item) => item.jobId === job.jobId))];
  saveBookmarks(memberId, merged);
  localStorage.removeItem(GUEST_KEY);
  return merged;
};
